# Phase 6 growth operations

## Goal

Use the first 30 days to learn which conversations turn into paid work. The business aspiration is USD 1,500 per month. Revenue, qualified inquiries and signed clients are separate measures. No number of visits guarantees a sale. The PRD proposes eight qualified inquiries, four discovery calls and two new clients per month by month three. Review these assumptions after the first month.

## Start here

1. Confirm the founder can access the restricted lead register and the notification worker. Email delivery still requires a verified sender and operator mailbox.
2. Confirm the privacy notice and campaign consent wording with the owner. Campaign attribution is off until the visitor separately allows it in Privacy choices.
3. Verify the Render site in Google Search Console, submit its sitemap and record the first complete week of clicks and impressions. Keep the property, search type, date range and filters consistent.
4. Run the campaign links command with SITE_URL set to the public HTTPS origin. Use the matching link only where the audience and destination fit.
5. Review new inquiries each working day. Record contact, qualification, calls held, signed work and collected payments as they happen.

## Thirty day plan

| When | Work | Evidence to review |
| --- | --- | --- |
| Days 1 to 3 | Test the inquiry path on a phone. Confirm contact and privacy details. Verify Search Console ownership and submit the sitemap. Choose one local audience and one international audience. | Form receipt, search property and baseline report |
| Days 4 to 7 | Identify ten relevant Ugandan businesses by researching their public websites. Review each site before writing a personal introduction. Share the website guide with people who asked for help. | Replies, accepted inquiries and questions raised |
| Days 8 to 14 | Offer a short discovery conversation to interested businesses. Share the automation guide with operations teams. Publish one useful observation from real work only with permission. | Qualified inquiries, calls held and reasons for hesitation |
| Days 15 to 21 | Approach a small set of relevant international teams with a specific knowledge assistant use case. Share the academy page with interested learners. Avoid bulk unsolicited messages. | Replies, consented campaign cohorts and academy interest |
| Days 22 to 28 | Review Search Console pages and queries. Improve the title or introduction where the page does not answer the search intent. Follow up with interested prospects using their preferred channel. | Comparable weekly search data, qualified leads and open follow ups |
| Days 29 to 30 | Record signed engagements and payments from actual business records. Review wins and losses, choose the next two experiments and assign due dates. | Monthly report and prioritized action list |

The outreach quantities are starting experiments. Adjust them to available time and the quality of responses. Never invent client results, testimonials or contact details. Respect requests to stop contact.

## Conversation starters

For a local business whose website has a specific issue, write a short note in your own words.

> Hello [name], I noticed [specific issue] while looking at your website on my phone. I put together a short guide on making inquiries easier to complete. If useful, I can walk you through the issue and discuss what a fix would involve.

For an operations team, start with a task they have described.

> Hello [name], you mentioned that your team copies [information] between [tools]. Would it be useful to map the steps together and identify where a person needs to review the result? I can share our automation checklist first.

Use only verified observations. Ask permission before sending follow ups and record the outcome in the lead register.

## Restricted reporting

Run from a trusted environment with DATABASE_URL in the secret manager. Set LEAD_OPERATOR before writes. The report contains aggregates and operator entered review text. Keep review text free of personal information.

    npm run growth -- report 30
    npm run growth -- links
    npm run leads -- list
    npm run leads -- status LEAD_UUID CONTACTED
    npm run leads -- status LEAD_UUID QUALIFIED
    npm run growth -- record LEAD_UUID DISCOVERY_HELD 2026-12-28T09:00:00Z
    npm run growth -- record LEAD_UUID SIGNED 2026-12-28T10:00:00Z
    npm run growth -- record LEAD_UUID PAYMENT_RECEIVED 2026-12-28T11:00:00Z 500.00 USD
    npm run growth -- add "Review the web inquiry guide" HIGH 2027-01-08
    npm run growth -- actions
    npm run growth -- action ACTION_UUID DONE

Use actual timestamps after the inquiry was created. A signed engagement can be recorded once per inquiry. Record payments only after receipt, in their original currency. Reports keep currencies separate. Status changes and sales activity record the operator. Avoid entering a payment twice.

For a weekly search review, create a private JSON file with the Monday date and observed totals. Use null for unavailable data. The numbers below illustrate the file format only.

    {
      "weekStart": "2026-12-28",
      "clicks": null,
      "impressions": null,
      "observations": "Search data pending. Review the first complete week."
    }

    npm run growth -- review PATH_TO_PRIVATE_JSON

The report groups accepted inquiries by creation week in Kampala time. Qualification means the owner marked the inquiry qualified at least once. Spam and synthetic checks are excluded. Signed engagements are counted per inquiry. Reconcile distinct clients against the sales register when one client has multiple engagements. A new inquiry is due after two weekdays, excluding weekends and without accounting for public holidays. Review older open inquiries as well as the selected period.

Retention previews exclude leads with recorded sales activity. Review those records under the approved financial retention policy.

The completion ratio uses consented event counts and can exceed one when sessions or retries differ. It is directional. Search Console clicks and impressions come from the manually entered search review. The report does not automatically access Search Console or financial systems. Campaign groups include only visitors who separately consented and arrived through a recognized link. An untagged inquiry is shown as unattributed.

## Weekly decisions

Review the oldest new inquiries, qualified rate, discovery calls, signed clients and recorded payments. Inspect search queries in Search Console and note the date range. Choose one change based on evidence, give it an owner and due date, and record the result the following week. If the sample is small, collect more observations before drawing conclusions.

## References

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Search Console performance reports](https://support.google.com/webmasters/answer/10268906)
