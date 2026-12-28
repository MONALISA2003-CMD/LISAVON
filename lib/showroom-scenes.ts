export type SceneFrame = { label: string; title: string; detail: string; value: string };
export type SceneStory = { name: string; context: string; frames: SceneFrame[] };
const frame = (label: string, title: string, detail: string, value: string): SceneFrame => ({ label, title, detail, value });

export const sceneStories: Record<string, SceneStory[]> = {
  "ai-automation": [
    { name: "Customer inquiry", context: "A hotel needs a booking website.", frames: [
      frame("Receive", "New project inquiry", "Grace requests room listings and booking availability.", "Inbox"),
      frame("Prepare", "Project brief", "The workflow groups the request and prepares a reply for review.", "Draft ready"),
      frame("Review", "Team approval", "A team member checks the details and approves the reply.", "Approved"),
      frame("Deliver", "Inquiry recorded", "The approved reply is sent and the follow up is assigned.", "Complete")] },
    { name: "Invoice review", context: "A supplier sends an invoice.", frames: [
      frame("Receive", "Supplier invoice", "The invoice includes a purchase reference and amount.", "Received"),
      frame("Match", "Order comparison", "The workflow compares the invoice with the purchase order.", "Matched"),
      frame("Review", "Finance approval", "Finance checks the amount before posting.", "Approved"),
      frame("Record", "Review recorded", "The approved invoice is ready for accounting.", "Complete")] }
  ],
  "rag-assistants": [
    { name: "Leave policy", context: "Find an answer in approved company documents.", frames: [
      frame("Ask", "How do employees request leave?", "A staff member asks a question about leave.", "Question"),
      frame("Retrieve", "Leave Policy, Section 3", "The relevant passage explains the supervisor approval process.", "Source found"),
      frame("Answer", "Submit a leave request", "Submit a leave request to your supervisor for approval. Source: Company Leave Policy, Section 3.", "Source cited")] }
  ],
  "ai-assistants": [
    { name: "Hotel booking", context: "A visitor asks about a booking website.", frames: [
      frame("Ask", "Can you build a booking website?", "The visitor asks about room listings and availability.", "New message"),
      frame("Respond", "Booking requirements", "We can discuss room listings, availability and booking requirements.", "Reply ready"),
      frame("Connect", "Project inquiry", "The visitor can share their details with the project team.", "Human handoff")] }
  ],
  "web-development": [
    { name: "Fashion gallery", context: "Explore a contemporary women’s fashion storefront.", frames: [
      frame("Browse", "The Everyday Collection", "Explore considered pieces in the latest collection.", "Collection"),
      frame("Select", "Cotton day dress", "Choose a size and review product details.", "Product detail"),
      frame("Review", "Your shopping bag", "One cotton day dress is ready to review before checkout.", "Bag updated")] },
    { name: "Travel gallery", context: "Explore a modern travel website.", frames: [
      frame("Browse", "The city collection", "Explore Dubai, Santorini, Paris, New York and Zermatt.", "Destinations"),
      frame("Select", "A stay in Zermatt", "Review a sample mountain itinerary and travel dates.", "Itinerary"),
      frame("Inquire", "Plan your journey", "Share dates and group size with the travel team.", "Inquiry ready")] }
  ],
  "mobile-apps": [
    { name: "Ride booking", context: "A rider books a trip in a mobile app.", frames: [
      frame("Enter", "Pickup and destination", "Kampala Road to Acacia Mall.", "Route entered"),
      frame("Review", "Trip estimate", "Review the route and a sample fare of UGX 12,000.", "Estimate ready"),
      frame("Confirm", "Driver on the way", "The rider confirms and follows the trip status.", "Confirmed")] }
  ],
  "business-systems": [
    { name: "Customer order", context: "Follow an order through the business.", frames: [
      frame("Sales", "Order 1042", "A customer orders 12 office chairs.", "UGX 3,600,000"),
      frame("Inventory", "Stock reserved", "The warehouse reserves 12 chairs for the order.", "12 reserved"),
      frame("Finance", "Invoice prepared", "Finance reviews the invoice and payment terms.", "Awaiting payment"),
      frame("Management", "Order overview", "The team sees the order, stock and invoice status together.", "Record updated")] },
    { name: "Supplier purchase", context: "Review a purchase from request to receipt.", frames: [
      frame("Purchases", "Purchase 208", "The team requests 30 desks from a supplier.", "Review requested"),
      frame("Finance", "Budget review", "Finance checks the proposed purchase amount.", "Approved"),
      frame("Inventory", "Delivery record", "The warehouse records the received quantities.", "Stock updated"),
      frame("Human resources", "Staff assignment", "A supervisor assigns the receiving task to the team.", "Assigned")] }
  ],
  "api-development": [
    { name: "Store integration", context: "A storefront shares an order with inventory.", frames: [
      frame("Send", "Order request", "The storefront sends an authenticated order request.", "Received"),
      frame("Validate", "Stock check", "The service validates the order and checks availability.", "Validated"),
      frame("Return", "Order confirmation", "The saved order reference is returned to the storefront.", "Confirmed")] },
    { name: "Safe retry", context: "A notification arrives twice.", frames: [
      frame("Send", "Payment notification", "A payment provider sends a unique reference.", "Received"),
      frame("Check", "Duplicate reference", "The service finds the existing payment record.", "Already recorded"),
      frame("Return", "Acknowledgment", "The service responds without creating another payment.", "Acknowledged")] }
  ],
  seo: [
    { name: "Local discovery", context: "A Kampala hotel improves its room pages.", frames: [
      frame("Inspect", "Search intent", "A traveler searches for a hotel near the city centre.", "Search"),
      frame("Improve", "Useful room details", "The hotel improves page titles, location information and room content.", "Changes planned"),
      frame("Measure", "Search performance", "The team reviews relevant impressions and booking inquiries over time.", "Review scheduled")] }
  ],
  "social-media": [
    { name: "Restaurant launch", context: "A restaurant introduces its new menu.", frames: [
      frame("Plan", "Audience and channel", "Choose a channel and the people the restaurant wants to reach.", "Campaign brief"),
      frame("Publish", "Menu story", "Share a visual menu story with a clear reservation action.", "Post planned"),
      frame("Review", "Audience response", "Review meaningful replies, visits and table inquiries.", "Review scheduled")] }
  ],
  "paid-search": [
    { name: "Travel campaign", context: "A tour operator reaches travelers searching for safaris.", frames: [
      frame("Target", "Relevant searches", "A paid campaign targets people looking for guided Uganda tours.", "Audience defined"),
      frame("Visit", "Sponsored placement", "An ad leads to a useful itinerary and inquiry page.", "Visit recorded"),
      frame("Review", "Campaign results", "The team compares spend with qualified inquiries.", "Review scheduled")] }
  ]
};
