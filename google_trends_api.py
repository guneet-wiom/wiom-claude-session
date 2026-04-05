"""
Google Trends API - Utility module using pytrends.
No API keys needed - works out of the box.

Usage:
  python google_trends_api.py                           # Run demo with sample queries
  python google_trends_api.py "wiom" "jio" "airtel"     # Compare up to 5 keywords

  # Or import in your own scripts:
  from google_trends_api import GoogleTrends
  gt = GoogleTrends()
  gt.interest_over_time(["wiom", "jio"], geo="IN", timeframe="today 3-m")
  gt.related_queries("broadband india")
  gt.trending_now(geo="IN")
"""
import sys
import json
from pytrends.request import TrendReq


class GoogleTrends:
    """Simple wrapper around pytrends for common operations."""

    def __init__(self, language="en-US", timezone=330):
        """
        Args:
            language: Language for results (default: en-US)
            timezone: UTC offset in minutes (default: 330 = IST / India)
        """
        self.pytrends = TrendReq(hl=language, tz=timezone)

    # ── 1. Interest Over Time ────────────────────────────────────
    def interest_over_time(self, keywords, geo="IN", timeframe="today 3-m"):
        """
        Get search interest over time for up to 5 keywords.

        Args:
            keywords: list of 1-5 search terms
            geo: country code ("IN"=India, "US"=USA, ""=worldwide)
            timeframe: "now 1-H", "now 4-H", "now 1-d", "now 7-d",
                       "today 1-m", "today 3-m", "today 12-m", "today 5-y",
                       "2024-01-01 2024-12-31" (custom range)

        Returns: pandas DataFrame with date index and keyword columns (0-100 scale)
        """
        self.pytrends.build_payload(keywords, cat=0, timeframe=timeframe, geo=geo)
        df = self.pytrends.interest_over_time()
        if 'isPartial' in df.columns:
            df = df.drop(columns=['isPartial'])
        return df

    # ── 2. Interest By Region ────────────────────────────────────
    def interest_by_region(self, keywords, geo="IN", timeframe="today 3-m",
                           resolution="REGION"):
        """
        Get search interest by region/state/city.

        Args:
            keywords: list of 1-5 search terms
            geo: country code
            resolution: "COUNTRY", "REGION" (state), "CITY", "DMA"

        Returns: pandas DataFrame with region rows and keyword columns
        """
        self.pytrends.build_payload(keywords, cat=0, timeframe=timeframe, geo=geo)
        df = self.pytrends.interest_by_region(resolution=resolution, inc_low_vol=True)
        return df.sort_values(by=keywords[0], ascending=False)

    # ── 3. Related Queries ───────────────────────────────────────
    def related_queries(self, keyword, geo="IN", timeframe="today 3-m"):
        """
        Get related search queries for a keyword.

        Args:
            keyword: single search term (string)
            geo: country code
            timeframe: time period

        Returns: dict with 'top' and 'rising' DataFrames
        """
        self.pytrends.build_payload([keyword], cat=0, timeframe=timeframe, geo=geo)
        result = self.pytrends.related_queries()
        return result.get(keyword, {})

    # ── 4. Related Topics ────────────────────────────────────────
    def related_topics(self, keyword, geo="IN", timeframe="today 3-m"):
        """
        Get related topics for a keyword.

        Returns: dict with 'top' and 'rising' DataFrames
        """
        self.pytrends.build_payload([keyword], cat=0, timeframe=timeframe, geo=geo)
        result = self.pytrends.related_topics()
        return result.get(keyword, {})

    # ── 5. Trending Searches (Daily) ─────────────────────────────
    def trending_daily(self, geo="india"):
        """
        Get today's trending searches.

        Args:
            geo: country name lowercase ("india", "united_states", etc.)

        Returns: pandas DataFrame of today's trending searches, or None if unavailable
        """
        try:
            return self.pytrends.trending_searches(pn=geo)
        except Exception:
            # Google occasionally deprecates/changes this endpoint
            return None

    # ── 6. Suggestions (Autocomplete) ────────────────────────────
    def suggestions(self, keyword):
        """
        Get Google Trends autocomplete suggestions for a keyword.

        Returns: list of dicts with 'mid', 'title', 'type' keys
        """
        return self.pytrends.suggestions(keyword=keyword)


# ── Pretty Printers ──────────────────────────────────────────────
def _print_section(title):
    print(f"\n{'=' * 60}")
    print(f"  {title}")
    print(f"{'=' * 60}")


def _print_dataframe(df, max_rows=15):
    if df is None or df.empty:
        print("  (no data)")
        return
    print(df.head(max_rows).to_string())


# ── Demo / Test ──────────────────────────────────────────────────
def run_demo(keywords=None):
    if keywords is None:
        keywords = ["wiom", "jio fiber", "airtel fiber"]

    print(f"\nKeywords: {keywords}")
    print(f"Region: India (IN)")

    gt = GoogleTrends()

    # 1. Interest over time
    _print_section("Interest Over Time (last 3 months, India)")
    df_time = gt.interest_over_time(keywords, geo="IN", timeframe="today 3-m")
    _print_dataframe(df_time, max_rows=10)
    if not df_time.empty:
        print(f"\n  Latest values:")
        latest = df_time.iloc[-1]
        for kw in keywords:
            print(f"    {kw}: {latest.get(kw, 'N/A')}")

    # 2. Interest by region (state)
    _print_section("Interest By State (India, last 3 months)")
    df_region = gt.interest_by_region(keywords, geo="IN", timeframe="today 3-m")
    _print_dataframe(df_region, max_rows=10)

    # 3. Related queries for first keyword
    _print_section(f"Related Queries for \"{keywords[0]}\"")
    related = gt.related_queries(keywords[0], geo="IN")

    print("\n  TOP queries:")
    if related.get('top') is not None and not related['top'].empty:
        for _, row in related['top'].head(10).iterrows():
            print(f"    {row['query']:40s}  (value: {row['value']})")
    else:
        print("    (no data)")

    print("\n  RISING queries:")
    if related.get('rising') is not None and not related['rising'].empty:
        for _, row in related['rising'].head(10).iterrows():
            print(f"    {row['query']:40s}  (value: {row['value']})")
    else:
        print("    (no data)")

    # 4. Today's trending in India
    _print_section("Today's Trending Searches in India")
    trending = gt.trending_daily(geo="india")
    if trending is not None and not trending.empty:
        for i, row in trending.head(15).iterrows():
            print(f"  {i+1:>3}. {row[0]}")
    else:
        print("  (no data)")

    # 5. Suggestions
    _print_section(f"Autocomplete Suggestions for \"{keywords[0]}\"")
    suggs = gt.suggestions(keywords[0])
    if suggs:
        for s in suggs[:8]:
            print(f"    {s.get('title', 'N/A'):30s}  ({s.get('type', '')})")
    else:
        print("    (no suggestions)")

    print(f"\n{'=' * 60}")
    print("  DONE - Google Trends is working!")
    print(f"{'=' * 60}")


if __name__ == '__main__':
    # Accept keywords from command line: python google_trends_api.py "wiom" "jio" "airtel"
    if len(sys.argv) > 1:
        kw_list = sys.argv[1:]
        if len(kw_list) > 5:
            print("WARNING: Google Trends supports max 5 keywords. Using first 5.")
            kw_list = kw_list[:5]
        run_demo(kw_list)
    else:
        run_demo()
