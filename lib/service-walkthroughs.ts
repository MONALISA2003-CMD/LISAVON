export type WalkthroughStep = { label: string; title: string; detail: string; status: string };
export type Walkthrough = { name: string; steps: WalkthroughStep[] };

const step = (label: string, title: string, detail: string, status: string): WalkthroughStep => ({ label, title, detail, status });

export const walkthroughs: Record<string, Walkthrough[]> = {
  "ai-automation": [
    { name: "Hotel inquiry", steps: [step("Receive", "Booking website inquiry", "A hotel owner asks for a site with room listings and availability.", "Received"), step("Prepare", "Project brief", "The request is grouped under web development and a reply is prepared.", "Draft ready"), step("Review", "Team approval", "A team member checks the requirements before approving the reply.", "Approved"), step("Close", "Inquiry updated", "The approved reply is recorded for follow up.", "Complete")] },
    { name: "Invoice review", steps: [step("Receive", "Supplier invoice", "An invoice arrives with an order reference and amount.", "Received"), step("Match", "Order comparison", "The invoice is compared with the purchase order.", "Matched"), step("Review", "Finance approval", "A finance team member checks the amount before posting.", "Approved"), step("Close", "Review recorded", "The invoice is marked ready for the accounting process.", "Complete")] }
  ],
  "rag-assistants": [
    { name: "Leave policy", steps: [step("Question", "How do employees request leave?", "A staff member searches the approved company policies.", "Question received"), step("Retrieve", "Leave Policy, Section 3", "Submit a leave request to your supervisor for approval.", "Source found"), step("Answer", "Submit a leave request", "Your supervisor reviews the request for approval. Source: Company Leave Policy, Section 3.", "Answer cited")] },
    { name: "Product manual", steps: [step("Question", "How do I reset the device?", "A support agent searches the product manuals.", "Question received"), step("Retrieve", "Setup Manual, Section 2", "Hold the reset button for five seconds until the indicator flashes.", "Source found"), step("Answer", "Reset the device", "Hold the reset button for five seconds until the indicator flashes. Source: Setup Manual, Section 2.", "Answer cited")] }
  ],
  "ai-assistants": [
    { name: "Hotel booking", steps: [step("Ask", "Can you build a booking website for my hotel?", "A visitor describes their project in the support workspace.", "New message"), step("Respond", "Room listings and availability", "We can discuss room listings, availability and booking requirements.", "Reply prepared"), step("Connect", "Start a project inquiry", "The visitor can share their details with the project team.", "Human handoff")] },
    { name: "Complex request", steps: [step("Ask", "Can you change our signed agreement?", "A customer asks about an existing contract.", "New message"), step("Check", "Contract review needed", "The assistant explains that a team member needs to review the agreement.", "Outside scope"), step("Connect", "Request a team review", "The conversation can be shared with the responsible team.", "Human handoff")] }
  ],
  "web-development": [
    { name: "Travel website", steps: [step("Explore", "Uganda travel itineraries", "A traveler browses destinations and trip lengths on a phone.", "Browsing"), step("Choose", "Three day itinerary", "The trip page shows inclusions, dates and a clear inquiry action.", "Trip selected"), step("Inquire", "Travel request", "The traveler shares dates and group size with the tour team.", "Inquiry ready")] },
    { name: "Fashion store", steps: [step("Explore", "New collection", "A shopper browses a responsive product collection.", "Browsing"), step("Choose", "Cotton shirt", "The product page shows available sizes and prices.", "Item selected"), step("Review", "Shopping basket", "The shopper reviews the selected size and quantity before checkout.", "Basket ready")] }
  ],
  "mobile-apps": [
    { name: "Cab booking", steps: [step("Enter", "Pickup and destination", "A rider enters their pickup point and destination.", "Route entered"), step("Review", "Trip estimate", "The app presents the route and estimated fare for review.", "Estimate ready"), step("Confirm", "Booking request", "The rider confirms and sees the booking status.", "Request sent")] },
    { name: "Field inspection", steps: [step("Open", "Site visit", "An inspector opens the assigned visit on a phone.", "Visit opened"), step("Record", "Inspection notes", "The inspector enters observations and attaches a photo.", "Notes saved"), step("Submit", "Visit report", "The report is submitted for the supervisor to review.", "Submitted")] }
  ],
  "business-systems": [
    { name: "Stock order", steps: [step("Receive", "New order", "A sales order arrives for twelve items.", "Received"), step("Check", "Inventory balance", "The system checks available stock against the order.", "Stock checked"), step("Update", "Order and stock record", "The approved order reserves stock and updates the team workspace.", "Record updated")] },
    { name: "Staff request", steps: [step("Receive", "Purchase request", "A staff member requests office supplies.", "Submitted"), step("Review", "Manager approval", "The manager reviews the request and budget.", "Approved"), step("Update", "Procurement record", "The approved request appears in the procurement queue.", "Record updated")] }
  ],
  "api-development": [
    { name: "Order integration", steps: [step("Send", "Store order", "The storefront sends an authenticated order request.", "Request received"), step("Validate", "Order details", "The receiving service checks required fields and the order reference.", "Validated"), step("Return", "Order confirmation", "The service returns the saved order identifier to the storefront.", "Response returned")] },
    { name: "Retry safely", steps: [step("Send", "Payment notification", "A payment provider sends a notification with a unique reference.", "Received"), step("Check", "Duplicate check", "The integration checks whether this reference was already processed.", "Already recorded"), step("Return", "Acknowledgment", "The service acknowledges the notification without creating a second record.", "Acknowledged")] }
  ],
  seo: [
    { name: "Local search", steps: [step("Inspect", "Hotel service page", "A hotel reviews how its room page appears in search.", "Page reviewed"), step("Improve", "Clear page details", "The team adds descriptive titles, useful room information and location details.", "Changes planned"), step("Measure", "Search performance", "The team tracks relevant impressions and inquiries over time.", "Review scheduled")] },
    { name: "Technical review", steps: [step("Inspect", "Broken page links", "A site review identifies links leading to missing pages.", "Issue found"), step("Improve", "Link corrections", "The team updates links to the right live pages.", "Fix planned"), step("Measure", "Follow up crawl", "A new crawl checks whether the affected links work.", "Validation planned")] }
  ],
  "social-media": [
    { name: "Tour launch", steps: [step("Plan", "Audience and offer", "A tour operator identifies travelers interested in weekend trips.", "Brief ready"), step("Publish", "Trip story", "A short video introduces the destination and links to the itinerary.", "Content planned"), step("Review", "Enquiry review", "The team reviews meaningful replies and itinerary inquiries.", "Review scheduled")] },
    { name: "Product update", steps: [step("Plan", "New collection", "A retailer selects a product story for its audience.", "Brief ready"), step("Publish", "Collection post", "A carousel shows product details and where to shop.", "Content planned"), step("Review", "Audience response", "The team compares saves, visits and inquiries against its goal.", "Review scheduled")] }
  ],
  "paid-search": [
    { name: "Travel campaign", steps: [step("Target", "Uganda safari tours", "A campaign focuses on relevant searches for guided tours.", "Audience defined"), step("Visit", "Tour landing page", "An ad leads to a page with itineraries and an inquiry form.", "Visit recorded"), step("Review", "Qualified inquiries", "The team reviews inquiry quality alongside spend and clicks.", "Review scheduled")] },
    { name: "Service campaign", steps: [step("Target", "Business website services", "The campaign selects searches from businesses looking for a website.", "Audience defined"), step("Visit", "Service page", "A visitor reads the scope and submits a project brief.", "Inquiry recorded"), step("Review", "Campaign performance", "The team reviews cost per inquiry and the quality of requests.", "Review scheduled")] }
  ]
};
