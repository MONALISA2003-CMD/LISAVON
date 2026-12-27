export const insights = [
  {
    slug: "website-inquiries", title: "What should a business website do for your next customer?",
    category: "Web development", service: "web-development", reading: "Practical guide",
    summary: "A practical way to review your website from the first search to a useful inquiry.",
    sections: [
      { title: "Start with the question customers ask", paragraphs: ["A visitor looking for a service in Kampala may need to know what you offer, where you work and how to reach you. Put those answers near the top of the relevant service page. Give each service a clear name that a customer would use."], points: [] },
      { title: "Walk through the inquiry on a phone", paragraphs: ["Open the page on a phone using a mobile connection. Follow the contact link, complete the form with test details and check that the confirmation appears. Ask someone responsible for inquiries to confirm receipt."], points: ["Keep the first request short enough to complete comfortably.", "Explain what happens after submission.", "Check that the form keeps its contents when a request fails."] },
      { title: "Measure useful conversations", paragraphs: ["Count accepted inquiries and record which ones become qualified conversations. Review the questions people ask before contacting you. If the same question comes up repeatedly, add the answer to the page. A visit alone does not tell you whether a customer was ready to buy."], points: [] }
    ]
  },
  {
    slug: "automation-readiness", title: "Which business tasks are ready for automation?",
    category: "AI and automation", service: "ai-automation", reading: "Practical guide",
    summary: "A checklist for choosing a first workflow and deciding where a person should review the result.",
    sections: [
      { title: "Map one repeated task", paragraphs: ["Choose a task such as copying order information into a tracker. Write down what starts the task, where the information comes from, who checks it and what happens when something is missing. Ask the person doing the work to confirm the steps."], points: [] },
      { title: "Choose the simplest reliable method", paragraphs: ["If the rules are stable, an integration may be enough. If the task involves interpreting text, an AI step may help. Test with examples that include unusual inputs and mistakes. Keep a person responsible for decisions that affect customers or money."], points: ["Record the time spent on the current task.", "Keep sensitive information out of tools that are not approved.", "Define how to pause the workflow and recover a failed item."] },
      { title: "Run a small trial", paragraphs: ["Compare the trial with the original process using the same kinds of work. Review errors as well as time saved. Expand only after the team knows who maintains the workflow and how to handle exceptions."], points: [] }
    ]
  },
  {
    slug: "knowledge-assistants", title: "How to prepare your documents for a knowledge assistant",
    category: "AI assistants", service: "rag-assistants", reading: "Practical guide",
    summary: "Prepare a useful document collection, source permissions and questions for an assistant evaluation.",
    sections: [
      { title: "Choose an approved source collection", paragraphs: ["Start with a narrow subject such as internal product guidance. Identify the owner of each document and remove outdated versions. Separate material that different teams are permitted to see. An assistant should respect those permissions when retrieving passages."], points: [] },
      { title: "Write questions before building", paragraphs: ["Collect questions staff actually ask. Include questions the documents cannot answer and questions that require an up to date source. For each one, record the expected source or the reason the assistant should decline."], points: ["Check whether the answer cites a relevant passage.", "Test access using accounts with different permissions.", "Review how document updates reach the search index."] },
      { title: "Plan for maintenance", paragraphs: ["Assign someone to review incorrect answers and update the source collection. Track the questions that fail during the trial. A useful assistant needs a clear way to say when its sources do not support an answer."], points: [] }
    ]
  }
] as const;
export const findInsight = (slug: string) => insights.find(item => item.slug === slug);
