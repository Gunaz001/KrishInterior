<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap — KRISH INTERIOR &amp; DESIGNER</title>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #F4F1EA; color: #242421; margin: 0; padding: 40px 24px; }
          .wrap { max-width: 960px; margin: 0 auto; }
          h1 { font-size: 28px; font-weight: 500; margin: 0 0 8px; }
          p { color: #5C5953; margin: 0 0 28px; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; background: #FAF8F4; border: 1px solid rgba(36,36,33,0.12); }
          th, td { text-align: left; padding: 14px 16px; border-bottom: 1px solid rgba(36,36,33,0.1); font-size: 14px; }
          th { font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #967C5A; background: #EDE8DD; }
          a { color: #242421; text-decoration: none; font-weight: 500; }
          a:hover { color: #967C5A; text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>KRISH INTERIOR &amp; DESIGNER — XML Sitemap</h1>
          <p>This XML Sitemap is used by search engines such as Google to index <strong>krishinteriors.in</strong>.</p>
          <table>
            <thead>
              <tr>
                <th>URL</th>
                <th>Last Modified</th>
                <th>Change Frequency</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td>
                    <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                  </td>
                  <td><xsl:value-of select="sitemap:lastmod"/></td>
                  <td><xsl:value-of select="sitemap:changefreq"/></td>
                  <td><xsl:value-of select="sitemap:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
