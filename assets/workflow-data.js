window.WORKFLOW_CATALOGUE = [
  {
    "title": "Invoice data extraction",
    "description": "Read invoice attachments from Gmail and send structured fields to a reconciliation sheet.",
    "category": "Documents",
    "steps": [
      "Gmail",
      "LlamaParse",
      "OpenAI",
      "Sheets"
    ],
    "tools": [
      "OpenAI",
      "Structured output",
      "HTTP request",
      "Gmail trigger",
      "Google Sheets",
      "Wait",
      "Switch",
      "Gmail",
      "Map fields",
      "AI chain",
      "Condition",
      "Split items",
      "Aggregate",
      "Merge"
    ],
    "nodes": 17,
    "slug": "invoice-data-extraction-f97dbf",
    "original": "Invoice data extraction with LlamaParse and OpenAI",
    "id": "NSA-001",
    "stepIcons": [
      "gmail-08c365.svg",
      "llamaparse.svg",
      "openailight-3e96ad.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "LlamaParse",
        "llamaparse.svg"
      ],
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ]
    ]
  },
  {
    "title": "Customer feedback analysis",
    "description": "Classify feedback as it arrives and keep the sentiment alongside each response in Google Sheets.",
    "category": "AI assistants",
    "steps": [
      "Form",
      "OpenAI",
      "Merge",
      "Sheets"
    ],
    "tools": [
      "Google Sheets",
      "Merge",
      "OpenAI",
      "Form"
    ],
    "nodes": 4,
    "slug": "customer-feedback-analysis-ed6bb7",
    "original": "AI Customer feedback sentiment analysis",
    "id": "NSA-002",
    "stepIcons": [
      "node-form-trigger.svg",
      "openai-96e911.svg",
      "node-merge.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ]
    ]
  },
  {
    "title": "Meeting notes to project tasks",
    "description": "Turn Fireflies meeting transcripts into Airtable tasks and notify the client about next steps.",
    "category": "Airtable",
    "steps": [
      "Fireflies",
      "AI agent",
      "Airtable",
      "Gmail"
    ],
    "tools": [
      "AI agent",
      "OpenAI",
      "Tool workflow",
      "Gmail tool",
      "Sub-workflow",
      "Split items",
      "Airtable",
      "Google calendar tool",
      "Webhook",
      "HTTP request"
    ],
    "nodes": 10,
    "slug": "meeting-notes-to-project-tasks-59dce0",
    "original": "AI Agent for project management and meetings with Airtable and Fireflies",
    "id": "NSA-003",
    "stepIcons": [
      "fireflies.png",
      "node-ai-agent.svg",
      "airtable-7eb7cb.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Fireflies",
        "fireflies.png"
      ]
    ]
  },
  {
    "title": "Appointment request screening",
    "description": "Review form enquiries, collect approval and create a calendar appointment for accepted requests.",
    "category": "Forms & surveys",
    "steps": [
      "Form",
      "Classify",
      "Approval",
      "Calendar"
    ],
    "tools": [
      "Form",
      "Map fields",
      "OpenAI",
      "Condition",
      "Gmail",
      "Google calendar",
      "Run workflow",
      "Sub-workflow",
      "AI chain",
      "Text classifier"
    ],
    "nodes": 19,
    "slug": "appointment-request-screening-a04a7d",
    "original": "Qualifying Appointment Requests with AI & n8n Forms",
    "id": "NSA-004",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-text-classifier.svg",
      "gmail-08c365.svg",
      "googlecalendar-871b9e.svg"
    ],
    "nodeTypes": [
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "n8n Form",
        "node-form-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ]
    ]
  },
  {
    "title": "Conversational expense tracker",
    "description": "Record an expense in chat and turn the message into a structured row in Google Sheets.",
    "category": "Drive & Sheets",
    "steps": [
      "Chat",
      "AI agent",
      "Extract",
      "Sheets"
    ],
    "tools": [
      "AI agent",
      "Chat",
      "Sub-workflow",
      "OpenAI",
      "Memory buffer window",
      "Extract fields",
      "Google Sheets",
      "Tool workflow"
    ],
    "nodes": 9,
    "slug": "conversational-expense-tracker-c8fe16",
    "original": "Simple Expense Tracker with n8n Chat, AI Agent and Google Sheets",
    "id": "NSA-005",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg",
      "node-information-extractor.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ]
    ]
  },
  {
    "title": "Company knowledge assistant",
    "description": "Index documents from Google Drive so colleagues can ask questions through a Gemini-powered chat.",
    "category": "Drive & Sheets",
    "steps": [
      "Drive",
      "Gemini",
      "Pinecone",
      "Chat"
    ],
    "tools": [
      "Vector store pinecone",
      "Embeddings google gemini",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "AI agent",
      "Tool vector store",
      "Google Drive",
      "Google drive trigger",
      "Memory buffer window",
      "Chat",
      "Gemini"
    ],
    "nodes": 15,
    "slug": "company-knowledge-assistant-3b0b2e",
    "original": "RAG Chatbot for Company Documents using Google Drive and Gemini",
    "id": "NSA-006",
    "stepIcons": [
      "googledrive-f12f3a.svg",
      "google-a15256.svg",
      "pinecone-411e41.svg",
      "node-chat-trigger.svg"
    ],
    "nodeTypes": [
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ],
      [
        "Embeddings Google Gemini",
        "google-a15256.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Google Drive Trigger",
        "googledrive-f12f3a.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ]
    ]
  },
  {
    "title": "Weekly web analytics brief",
    "description": "Compare seven days of Google Analytics data with the previous year and deliver a summary by email and Telegram.",
    "category": "Research & analytics",
    "steps": [
      "Schedule",
      "Analytics",
      "Summarise",
      "Deliver"
    ],
    "tools": [
      "Schedule",
      "Google analytics",
      "Email send",
      "Telegram",
      "OpenAI",
      "Tool calculator",
      "Summarize",
      "Code",
      "Map fields"
    ],
    "nodes": 13,
    "slug": "weekly-web-analytics-brief-d9b8cf",
    "original": "Create a Google Analytics Data Report with AI and send it to E-Mail and Telegram",
    "id": "NSA-007",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "analytics-b519b2.svg",
      "node-summarize.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Google Analytics",
        "analytics-b519b2.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Calculator",
        "node-calculator.svg"
      ],
      [
        "Summarize",
        "node-summarize.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Slack support ticket intake",
    "description": "Read support conversations in Slack, check existing issues and turn new requests into Linear tickets.",
    "category": "Slack",
    "steps": [
      "Slack",
      "Check issues",
      "Draft ticket",
      "Linear"
    ],
    "tools": [
      "Slack",
      "OpenAI",
      "Structured output",
      "Schedule",
      "Map fields",
      "Condition",
      "Linear",
      "AI chain",
      "Merge",
      "Aggregate"
    ],
    "nodes": 12,
    "slug": "slack-support-ticket-intake-075864",
    "original": "Customer Support Channel and Ticketing System with Slack and Linear",
    "id": "NSA-008",
    "stepIcons": [
      "slack-ab55ca.svg",
      "linear-5f4b39.svg",
      "openailight-3e96ad.svg",
      "linear-5f4b39.svg"
    ],
    "nodeTypes": [
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Linear",
        "linear-5f4b39.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ]
    ]
  },
  {
    "title": "Outlook inbox categorisation",
    "description": "Review messages with Ollama and route them to the appropriate Outlook categories.",
    "category": "Email",
    "steps": [
      "Outlook",
      "Ollama",
      "Classify",
      "Route mail"
    ],
    "tools": [
      "Manual start",
      "Lm chat ollama",
      "Outlook",
      "Batch items",
      "Markdown",
      "Map fields",
      "Filter",
      "Condition",
      "AI agent",
      "Merge",
      "Switch"
    ],
    "nodes": 26,
    "slug": "outlook-inbox-categorisation-1b1aa3",
    "original": "Auto Categorise Outlook Emails with AI",
    "id": "NSA-009",
    "stepIcons": [
      "outlook-0dd583.svg",
      "ollama-4365d3.svg",
      "node-ai-agent.svg",
      "node-switch.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Ollama Chat Model",
        "ollama-4365d3.svg"
      ],
      [
        "Microsoft Outlook",
        "outlook-0dd583.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Daily meeting brief",
    "description": "Read upcoming events from Google Calendar and send a Gemini-generated briefing to Slack.",
    "category": "AI assistants",
    "steps": [
      "Schedule",
      "Calendar",
      "Gemini",
      "Slack"
    ],
    "tools": [
      "Slack",
      "Google calendar tool",
      "AI agent",
      "Schedule",
      "Gemini"
    ],
    "nodes": 5,
    "slug": "daily-meeting-brief-c454c2",
    "original": "Daily meetings summarization with Gemini AI",
    "id": "NSA-010",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "googlecalendar-871b9e.svg",
      "google-a15256.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ]
    ]
  },
  {
    "title": "Human-approved email replies",
    "description": "Draft responses to incoming IMAP messages and bring a person into the approval step.",
    "category": "Email",
    "steps": [
      "Email read imap",
      "Chain summarization",
      "Email send",
      "Email send"
    ],
    "tools": [
      "Email read imap",
      "Markdown",
      "Email send",
      "Chain summarization",
      "AI agent",
      "OpenAI",
      "Map fields",
      "Condition"
    ],
    "nodes": 10,
    "slug": "a-very-simple-human-in-the-loop-email-response-system-using-ai-and-imap-d2f41b",
    "original": "A Very Simple Human in the Loop Email Response System Using AI and IMAP",
    "id": "NSA-011",
    "stepIcons": [
      "fa-inbox.svg",
      "node-summarization-chain.svg",
      "node-send-mail.svg",
      "node-send-mail.svg"
    ],
    "nodeTypes": [
      [
        "Email Trigger (IMAP)",
        "fa-inbox.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "Meeting transcript follow-up",
    "description": "Extract next steps from a meeting transcript so the team can review the actions after the call.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Switch",
      "Split items",
      "Map fields"
    ],
    "tools": [
      "OpenAI",
      "HTTP request",
      "Google Drive",
      "Manual start",
      "Extract from file",
      "Google calendar",
      "Structured output",
      "Sub-workflow",
      "Map fields",
      "Switch",
      "Split items",
      "Tool workflow",
      "AI agent"
    ],
    "nodes": 19,
    "slug": "actioning-your-meeting-next-steps-using-transcripts-and-ai-679895",
    "original": "Actioning Your Meeting Next Steps using Transcripts and AI",
    "id": "NSA-012",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-switch.svg",
      "node-split-out.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Positive feedback to Notion",
    "description": "Identify positive feedback messages and collect them in a Notion table.",
    "category": "Notion",
    "steps": [
      "Typeform trigger",
      "Google cloud natural language",
      "Notion",
      "Slack"
    ],
    "tools": [
      "Typeform trigger",
      "Google cloud natural language",
      "Condition",
      "Notion",
      "Slack",
      "Trello"
    ],
    "nodes": 6,
    "slug": "add-positive-feedback-messages-to-a-table-in-notion-dd3b8d",
    "original": "Add positive feedback messages to a table in Notion",
    "id": "NSA-013",
    "stepIcons": [
      "typeform-749235.svg",
      "googlecloudnaturallanguage-8de54d.png",
      "notion-026cad.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Typeform Trigger",
        "typeform-749235.svg"
      ],
      [
        "Google Cloud Natural Language",
        "googlecloudnaturallanguage-8de54d.png"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Trello",
        "trello-884ed2.svg"
      ]
    ]
  },
  {
    "title": "AI developer demo",
    "description": "Explore the agent and tool integrations used in the AI Developers meetup example.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Condition",
      "Code"
    ],
    "tools": [
      "Slack",
      "Code",
      "Text splitter recursive character text splitter",
      "Embeddings open ai",
      "Document default data loader",
      "OpenAI",
      "Retriever vector store",
      "HTTP request",
      "Finish",
      "Vector store pinecone",
      "Chain retrieval qa",
      "Claude",
      "Tool http request",
      "AI agent",
      "Memory buffer window",
      "Chat",
      "Gmail",
      "Gmail trigger",
      "Text classifier",
      "Webhook",
      "Condition"
    ],
    "nodes": 26,
    "slug": "advanced-ai-demo-presented-at-ai-developers-14-meetup-78eedd",
    "original": "Advanced AI Demo (Presented at AI Developers #14 meetup)",
    "id": "NSA-014",
    "stepIcons": [
      "node-webhook.svg",
      "node-if.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Vector Store Retriever",
        "node-vector-store-retriever.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "Anthropic Chat Model",
        "anthropic-d1c7c3.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "Telegram tool assistant",
    "description": "Connect Telegram messages to a LangChain agent that can call tools during a conversation.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "AI agent",
      "Telegram"
    ],
    "tools": [
      "OpenAI",
      "Memory buffer window",
      "Telegram trigger",
      "Telegram",
      "Telegram tool",
      "Tool http request",
      "AI agent"
    ],
    "nodes": 7,
    "slug": "agentic-telegram-ai-bot-with-langchain-nodes-and-new-tools-f65152",
    "original": "Agentic Telegram AI bot with LangChain nodes and new tools",
    "id": "NSA-015",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-ai-agent.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Agent chat starter",
    "description": "Send a chat message through an n8n agent and inspect the response in the editor.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "AI agent"
    ],
    "tools": [
      "OpenAI",
      "Memory buffer window",
      "Tool serp api",
      "Chat",
      "AI agent"
    ],
    "nodes": 5,
    "slug": "ai-agent-chat-a467c1",
    "original": "AI agent chat",
    "id": "NSA-016",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "SerpApi (Google Search)",
        "serpapi-4673b3.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Telegram notes and memory",
    "description": "Give a Telegram assistant persistent notes to refer back to in future conversations.",
    "category": "Telegram",
    "steps": [
      "Chat",
      "Merge",
      "Aggregate",
      "Telegram"
    ],
    "tools": [
      "Chat",
      "OpenAI",
      "Map fields",
      "Memory buffer window",
      "Google docs tool",
      "Google docs",
      "Telegram",
      "AI agent",
      "Aggregate",
      "Merge"
    ],
    "nodes": 13,
    "slug": "ai-agent-chatbot-long-term-memory-note-storage-telegram-990f53",
    "original": "AI Agent Chatbot + LONG TERM Memory + Note Storage + Telegram",
    "id": "NSA-017",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-merge.svg",
      "node-aggregate.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Google Docs",
        "googledocs-a96e00.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ]
    ]
  },
  {
    "title": "Instagram direct message assistant",
    "description": "Connect Manychat to OpenAI to handle incoming Instagram conversations.",
    "category": "Social media",
    "steps": [
      "Webhook",
      "Map fields",
      "AI agent",
      "Respond"
    ],
    "tools": [
      "Map fields",
      "Memory buffer window",
      "OpenAI",
      "Respond",
      "Webhook",
      "AI agent"
    ],
    "nodes": 6,
    "slug": "ai-agent-for-instagram-dm-inbox-manychat-openai-integration-78ed7d",
    "original": "AI agent for Instagram DM inbox. Manychat + OpenAI integration",
    "id": "NSA-018",
    "stepIcons": [
      "node-webhook.svg",
      "fa-pen.svg",
      "node-ai-agent.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "n8n creator discovery",
    "description": "Find popular workflows by exploring the n8n creator leaderboard with an agent.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Split items",
      "Map fields",
      "Map fields"
    ],
    "tools": [
      "HTTP request",
      "Map fields",
      "Limit",
      "Aggregate",
      "Filter",
      "OpenAI",
      "Sub-workflow",
      "Chat",
      "Tool workflow",
      "Convert to file",
      "AI agent",
      "Read write file",
      "Lm chat ollama",
      "Merge",
      "Split items",
      "Sort",
      "Memory buffer window"
    ],
    "nodes": 27,
    "slug": "ai-agent-for-n8n-creators-leaderboard-find-popular-workflows-5a939d",
    "original": "AI Agent for n8n Creators Leaderboard - Find Popular Workflows",
    "id": "NSA-019",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-split-out.svg",
      "fa-pen.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Read/Write Files from Disk",
        "node-read-write-files-from-disk.svg"
      ],
      [
        "Ollama Chat Model",
        "ollama-4365d3.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Sort",
        "node-sort.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ]
    ]
  },
  {
    "title": "Meeting insights assistant",
    "description": "Process incoming meeting data and make the discussion available for follow-up questions.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "PostgreSQL",
      "Condition",
      "OpenAI"
    ],
    "tools": [
      "OpenAI",
      "PostgreSQL",
      "Postgres tool",
      "HTTP request",
      "Supabase",
      "Map fields",
      "Webhook",
      "Condition"
    ],
    "nodes": 9,
    "slug": "ai-agent-for-realtime-insights-on-meetings-ce5ff8",
    "original": "AI Agent for realtime insights on meetings",
    "id": "NSA-020",
    "stepIcons": [
      "node-webhook.svg",
      "postgres-f533f1.svg",
      "node-if.svg",
      "openai-96e911.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Postgres",
        "postgres-f533f1.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Supabase",
        "supabase-04d9c7.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "Google Calendar assistant",
    "description": "Use natural-language requests to work with calendar events through an OpenAI agent.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "AI agent"
    ],
    "tools": [
      "Chat",
      "OpenAI",
      "Memory buffer window",
      "Google calendar tool",
      "AI agent"
    ],
    "nodes": 6,
    "slug": "ai-agent-google-calendar-assistant-using-openai-f3504b",
    "original": "AI Agent Google calendar assistant using OpenAI",
    "id": "NSA-021",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Webpage research agent",
    "description": "Retrieve content from web pages and pass the results into an agent conversation.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "HTTP request",
      "Condition",
      "Map fields"
    ],
    "tools": [
      "Manual chat trigger",
      "OpenAI",
      "HTTP request",
      "Map fields",
      "Condition",
      "Sub-workflow",
      "AI agent",
      "Markdown",
      "Tool workflow"
    ],
    "nodes": 16,
    "slug": "ai-agent-that-can-scrape-webpages-cdaf31",
    "original": "AI agent that can scrape webpages",
    "id": "NSA-022",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-http-request.svg",
      "node-if.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Chat Trigger",
        "fa-comments.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ]
    ]
  },
  {
    "title": "Airtable data assistant",
    "description": "Ask questions about Airtable records and analyse the results in chat.",
    "category": "Airtable",
    "steps": [
      "Sub-workflow",
      "OpenAI",
      "Condition",
      "Map fields"
    ],
    "tools": [
      "OpenAI",
      "AI agent",
      "Memory buffer window",
      "Chat",
      "Sub-workflow",
      "Map fields",
      "Switch",
      "Aggregate",
      "Merge",
      "Condition",
      "Tool workflow",
      "Tool code",
      "Airtable",
      "HTTP request"
    ],
    "nodes": 30,
    "slug": "ai-agent-to-chat-with-airtable-and-analyze-data-10ad1f",
    "original": "AI Agent to chat with Airtable and analyze data",
    "id": "NSA-023",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "openai-96e911.svg",
      "node-if.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Code Tool",
        "fa-code.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "Supabase file assistant",
    "description": "Make files in Supabase Storage available to a conversational assistant.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "HTTP request",
      "Switch",
      "Vector store supabase"
    ],
    "tools": [
      "HTTP request",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Extract from file",
      "Embeddings open ai",
      "Supabase",
      "Condition",
      "Batch items",
      "Manual start",
      "Aggregate",
      "Chat",
      "OpenAI",
      "Tool vector store",
      "Switch",
      "Vector store supabase",
      "Merge",
      "AI agent"
    ],
    "nodes": 22,
    "slug": "ai-agent-to-chat-with-files-in-supabase-storage-510efb",
    "original": "AI Agent To Chat With Files In Supabase Storage",
    "id": "NSA-024",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "node-switch.svg",
      "supabase-04d9c7.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Supabase",
        "supabase-04d9c7.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Supabase Vector Store",
        "supabase-04d9c7.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Supabase database assistant",
    "description": "Use a chat interface to query data in a Supabase PostgreSQL database.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "AI agent"
    ],
    "tools": [
      "Chat",
      "OpenAI",
      "Postgres tool",
      "AI agent"
    ],
    "nodes": 6,
    "slug": "ai-agent-to-chat-with-supabase-postgresql-db-b9f7c0",
    "original": "AI Agent to chat with Supabase PostgreSQL DB",
    "id": "NSA-025",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Postgres",
        "postgres-f533f1.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Search Console assistant",
    "description": "Explore Search Console performance data using OpenAI and PostgreSQL.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Switch",
      "HTTP request",
      "Aggregate"
    ],
    "tools": [
      "Memory postgres chat",
      "OpenAI",
      "Map fields",
      "Webhook",
      "Respond",
      "Tool workflow",
      "Sub-workflow",
      "Switch",
      "HTTP request",
      "Aggregate",
      "AI agent"
    ],
    "nodes": 16,
    "slug": "ai-agent-to-chat-with-your-search-console-data-using-openai-and-postgres-7533ac",
    "original": "AI Agent to chat with your Search Console Data, using OpenAI and Postgres",
    "id": "NSA-026",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-switch.svg",
      "node-http-request.svg",
      "node-aggregate.svg"
    ],
    "nodeTypes": [
      [
        "Postgres Chat Memory",
        "postgres-f533f1.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Weather and Wikipedia assistant",
    "description": "Answer weather and reference questions with Ollama and external information tools.",
    "category": "AI assistants",
    "steps": [
      "Manual chat trigger",
      "AI agent"
    ],
    "tools": [
      "Manual chat trigger",
      "Tool wikipedia",
      "Memory buffer window",
      "AI agent",
      "Tool http request",
      "Lm chat ollama"
    ],
    "nodes": 6,
    "slug": "ai-agent-with-ollama-for-current-weather-and-wiki-2417c6",
    "original": "AI Agent with Ollama for current weather and wiki",
    "id": "NSA-027",
    "stepIcons": [
      "fa-comments.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Manual Chat Trigger",
        "fa-comments.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ],
      [
        "Ollama Chat Model",
        "ollama-4365d3.svg"
      ]
    ]
  },
  {
    "title": "Workflow retrieval assistant",
    "description": "Retrieve information through another n8n workflow and use it to answer a question.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Map fields",
      "Chain retrieval qa"
    ],
    "tools": [
      "Manual start",
      "Retriever workflow",
      "Chain retrieval qa",
      "OpenAI",
      "Map fields"
    ],
    "nodes": 5,
    "slug": "ai-ask-questions-about-any-data-source-using-the-n8n-workflow-retriever-8d8a15",
    "original": "AI Ask questions about any data source (using the n8n workflow retriever)",
    "id": "NSA-028",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-question-and-answer-chain.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Workflow Retriever",
        "node-workflow-retriever.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "CV analysis for HR",
    "description": "Extract information from CVs and prepare candidate evaluations for a recruiter to review.",
    "category": "AI assistants",
    "steps": [
      "Form",
      "Extract fields",
      "Map fields",
      "Google Sheets"
    ],
    "tools": [
      "Form",
      "Extract from file",
      "Extract fields",
      "Chain summarization",
      "Merge",
      "Map fields",
      "Google Sheets",
      "Structured output",
      "AI chain",
      "Google Drive",
      "OpenAI"
    ],
    "nodes": 12,
    "slug": "ai-automated-hr-workflow-for-cv-analysis-and-candidate-evaluation-3e27a7",
    "original": "AI Automated HR Workflow for CV Analysis and Candidate Evaluation",
    "id": "NSA-029",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-information-extractor.svg",
      "fa-pen.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "Connected data chat",
    "description": "Expose a data source as an n8n workflow tool for a conversational agent.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Hacker news",
      "Map fields",
      "Code"
    ],
    "tools": [
      "Manual chat trigger",
      "Sub-workflow",
      "Hacker news",
      "Map fields",
      "AI agent",
      "OpenAI",
      "Code",
      "Tool workflow"
    ],
    "nodes": 8,
    "slug": "ai-chat-with-any-data-source-using-the-n8n-workflow-tool-686cf4",
    "original": "AI chat with any data source (using the n8n workflow tool)",
    "id": "NSA-030",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "hackernews-4002d4.png",
      "fa-pen.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "Manual Chat Trigger",
        "fa-comments.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Hacker News",
        "hackernews-4002d4.png"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ]
    ]
  },
  {
    "title": "Web search chatbot",
    "description": "Let a chat assistant look up information on the web while composing a response.",
    "category": "AI assistants",
    "steps": [
      "Manual chat trigger",
      "AI agent"
    ],
    "tools": [
      "Manual chat trigger",
      "OpenAI",
      "Tool wikipedia",
      "Memory buffer window",
      "Tool serp api",
      "AI agent"
    ],
    "nodes": 6,
    "slug": "ai-chatbot-that-can-search-the-web-f9245e",
    "original": "AI chatbot that can search the web",
    "id": "NSA-031",
    "stepIcons": [
      "fa-comments.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Manual Chat Trigger",
        "fa-comments.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "SerpApi (Google Search)",
        "serpapi-4673b3.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Stock research Q&A",
    "description": "Use a team of agents to organise fundamental stock research for questions and follow-up.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Chain retrieval qa",
      "Respond"
    ],
    "tools": [
      "Embeddings open ai",
      "Manual chat trigger",
      "Chain retrieval qa",
      "Respond",
      "Retriever vector store",
      "Webhook",
      "Manual start",
      "Google Drive",
      "Document binary input loader",
      "Text splitter recursive character text splitter",
      "Vector store qdrant",
      "OpenAI"
    ],
    "nodes": 14,
    "slug": "ai-crew-to-automate-fundamental-stock-analysis-q-a-workflow-8e06d1",
    "original": "AI Crew to Automate Fundamental Stock Analysis - Q&A Workflow",
    "id": "NSA-032",
    "stepIcons": [
      "node-webhook.svg",
      "node-question-and-answer-chain.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Manual Chat Trigger",
        "fa-comments.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Vector Store Retriever",
        "node-vector-store-retriever.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Binary Input Loader",
        "binary-e73a2d.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "Airtable prompt-driven extraction",
    "description": "Use prompts maintained in Airtable to control the information extracted from an input.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Switch",
      "HTTP request",
      "Airtable"
    ],
    "tools": [
      "Switch",
      "Code",
      "HTTP request",
      "Extract from file",
      "Map fields",
      "Batch items",
      "Finish",
      "AI chain",
      "Filter",
      "OpenAI",
      "Airtable",
      "Webhook",
      "Manual start"
    ],
    "nodes": 36,
    "slug": "ai-data-extraction-with-dynamic-prompts-and-airtable-91a903",
    "original": "AI Data Extraction with Dynamic Prompts and Airtable",
    "id": "NSA-033",
    "stepIcons": [
      "node-webhook.svg",
      "node-switch.svg",
      "node-http-request.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ]
    ]
  },
  {
    "title": "Baserow prompt-driven extraction",
    "description": "Drive an extraction workflow with prompts stored in Baserow.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Finish",
      "HTTP request",
      "HTTP request"
    ],
    "tools": [
      "Webhook",
      "Switch",
      "HTTP request",
      "Code",
      "Map fields",
      "Extract from file",
      "Batch items",
      "Finish",
      "AI chain",
      "Split items",
      "Filter",
      "OpenAI"
    ],
    "nodes": 30,
    "slug": "ai-data-extraction-with-dynamic-prompts-and-baserow-639601",
    "original": "AI Data Extraction with Dynamic Prompts and Baserow",
    "id": "NSA-034",
    "stepIcons": [
      "node-webhook.svg",
      "node-no-operation.svg",
      "node-http-request.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "Strava training insights",
    "description": "Analyse activity data from Strava and turn it into a personalised training summary.",
    "category": "AI assistants",
    "steps": [
      "Strava trigger",
      "Code",
      "Code",
      "Email send"
    ],
    "tools": [
      "Strava trigger",
      "Gemini",
      "Gmail",
      "Code",
      "AI agent",
      "Email send",
      "Whats app"
    ],
    "nodes": 10,
    "slug": "ai-fitness-coach-strava-data-analysis-and-personalized-training-insights-344603",
    "original": "AI Fitness Coach Strava Data Analysis and Personalized Training Insights",
    "id": "NSA-035",
    "stepIcons": [
      "strava-a56874.svg",
      "node-code.svg",
      "node-code.svg",
      "node-send-mail.svg"
    ],
    "nodeTypes": [
      [
        "Strava Trigger",
        "strava-a56874.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "WhatsApp Business Cloud",
        "whatsapp-c0ae11.svg"
      ]
    ]
  },
  {
    "title": "Web research to Google Sheets",
    "description": "Retrieve page content with Jina, process it with OpenAI and organise the results in Sheets.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "HTTP request",
      "Split items",
      "Google Sheets"
    ],
    "tools": [
      "Manual start",
      "Split items",
      "Google Sheets",
      "OpenAI",
      "Extract fields",
      "HTTP request"
    ],
    "nodes": 6,
    "slug": "ai-powered-web-scraping-with-jina-google-sheets-and-openai-the-easy-way-f1a933",
    "original": "AI Powered Web Scraping with Jina, Google Sheets and OpenAI the EASY way",
    "id": "NSA-036",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "node-split-out.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "Social captions in Airtable",
    "description": "Generate captions for social posts and manage the copy in Airtable.",
    "category": "AI assistants",
    "steps": [
      "Airtable trigger",
      "Airtable",
      "AI agent",
      "Airtable"
    ],
    "tools": [
      "AI agent",
      "OpenAI",
      "Memory buffer window",
      "Airtable",
      "Wait",
      "Map fields",
      "Airtable trigger",
      "Airtable tool"
    ],
    "nodes": 9,
    "slug": "ai-social-media-caption-creator-creates-social-media-post-captions-in-airt-82c13c",
    "original": "AI Social Media Caption Creator creates social media post captions in Airtable",
    "id": "NSA-037",
    "stepIcons": [
      "airtable-7eb7cb.svg",
      "airtable-7eb7cb.svg",
      "node-ai-agent.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Airtable Trigger",
        "airtable-7eb7cb.svg"
      ]
    ]
  },
  {
    "title": "Podcast summaries with context",
    "description": "Summarise a podcast episode and enrich the result with background from Wikipedia.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Chain summarization",
      "AI agent",
      "Gmail"
    ],
    "tools": [
      "Manual start",
      "Code",
      "Document json input loader",
      "Text splitter recursive character text splitter",
      "Item lists",
      "Chain summarization",
      "OpenAI",
      "Tool wikipedia",
      "Gmail",
      "Structured output",
      "AI chain",
      "AI agent"
    ],
    "nodes": 15,
    "slug": "ai-summarize-podcast-episode-and-enhance-using-wikipedia-60cc41",
    "original": "AI Summarize podcast episode and enhance using Wikipedia",
    "id": "NSA-038",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-summarization-chain.svg",
      "node-ai-agent.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "JSON Input Loader",
        "json-034fbf.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Item Lists",
        "itemlists-8d17a3.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Voice chat with memory",
    "description": "Send audio through a webhook and combine conversation memory, language models and ElevenLabs speech.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Aggregate",
      "Memory manager",
      "Respond"
    ],
    "tools": [
      "Memory manager",
      "Aggregate",
      "Memory buffer window",
      "Gemini",
      "Respond",
      "HTTP request",
      "Limit",
      "AI chain",
      "Webhook",
      "OpenAI"
    ],
    "nodes": 11,
    "slug": "ai-voice-chat-using-webhook-memory-manager-openai-google-gemini-elevenlabs-f47795",
    "original": "AI Voice Chat using Webhook, Memory Manager, OpenAI, Google Gemini & ElevenLabs",
    "id": "NSA-039",
    "stepIcons": [
      "node-webhook.svg",
      "node-aggregate.svg",
      "node-chat-memory-manager.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Chat Memory Manager",
        "node-chat-memory-manager.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Restaurant voice assistant",
    "description": "Connect spoken customer enquiries to OpenAI and return audio replies through ElevenLabs.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "HTTP request",
      "Google Drive",
      "Vector store qdrant"
    ],
    "tools": [
      "AI agent",
      "Tool vector store",
      "Vector store qdrant",
      "Embeddings open ai",
      "Manual start",
      "HTTP request",
      "Google Drive",
      "Document default data loader",
      "Text splitter token splitter",
      "Respond",
      "OpenAI",
      "Webhook",
      "Memory buffer window"
    ],
    "nodes": 18,
    "slug": "ai-voice-chatbot-with-elevenlabs-openai-for-customer-service-and-restauran-010c79",
    "original": "AI Voice Chatbot with ElevenLabs & OpenAI for Customer Service and Restaurants",
    "id": "NSA-040",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "googledrive-f12f3a.svg",
      "qdrant-0b6590.svg"
    ],
    "nodeTypes": [
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ]
    ]
  },
  {
    "title": "Sales research assistant",
    "description": "Gather web research to help sales teams prepare for a conversation.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Map fields",
      "Batch items",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "Map fields",
      "OpenAI",
      "Tool workflow",
      "Tool serp api",
      "Structured output",
      "Batch items",
      "Google Sheets",
      "Merge",
      "Schedule",
      "AI agent"
    ],
    "nodes": 14,
    "slug": "ai-web-researcher-for-sales-707949",
    "original": "AI web researcher for sales",
    "id": "NSA-041",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "fa-th-large.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "SerpApi (Google Search)",
        "serpapi-4673b3.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "YouTube niche trend research",
    "description": "Explore videos in a chosen niche to identify content trends.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "AI agent"
    ],
    "tools": [
      "AI agent",
      "Chat",
      "Tool workflow",
      "OpenAI",
      "Memory buffer window",
      "HTTP request",
      "You tube",
      "Map fields",
      "Code",
      "Batch items",
      "Condition"
    ],
    "nodes": 13,
    "slug": "ai-youtube-trend-finder-based-on-niche-375e3e",
    "original": "AI YouTube Trend Finder Based On Niche",
    "id": "NSA-042",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "YouTube",
        "youtube-c7e53e.png"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "ERPNext lead enquiries",
    "description": "Process incoming sales enquiries and organise follow-up information in ERPNext.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "HTTP request",
      "Code",
      "Outlook"
    ],
    "tools": [
      "AI agent",
      "OpenAI",
      "Google sheets tool",
      "Map fields",
      "Condition",
      "Outlook",
      "Code",
      "Google docs tool",
      "HTTP request",
      "Webhook"
    ],
    "nodes": 16,
    "slug": "ai-driven-lead-management-and-inquiry-automation-with-erpnext-n8n-904fd4",
    "original": "AI-Driven Lead Management and Inquiry Automation with ERPNext & n8n",
    "id": "NSA-043",
    "stepIcons": [
      "node-webhook.svg",
      "node-http-request.svg",
      "node-code.svg",
      "outlook-0dd583.svg"
    ],
    "nodeTypes": [
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Microsoft Outlook",
        "outlook-0dd583.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Google Docs",
        "googledocs-a96e00.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ]
    ]
  },
  {
    "title": "WordPress article summaries",
    "description": "Generate a short summary block from the text of a WordPress post.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Condition",
      "OpenAI",
      "Slack"
    ],
    "tools": [
      "Manual start",
      "Text classifier",
      "OpenAI",
      "Batch items",
      "Condition",
      "Webhook",
      "Schedule",
      "HTTP request",
      "Google Sheets",
      "Markdown",
      "Slack",
      "Map fields",
      "Date time",
      "Wordpress",
      "Finish"
    ],
    "nodes": 21,
    "slug": "ai-generated-summary-block-for-wordpress-posts-d3361f",
    "original": "AI-Generated Summary Block for WordPress Posts",
    "id": "NSA-044",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-if.svg",
      "openai-96e911.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Date & Time",
        "fa-clock.svg"
      ],
      [
        "Wordpress",
        "wordpress-58b5b7.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ]
    ]
  },
  {
    "title": "ERPNext candidate review",
    "description": "Prepare candidate shortlists in ERPNext for review by the hiring team.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Switch",
      "AI agent",
      "Outlook"
    ],
    "tools": [
      "Code",
      "Map fields",
      "Erp next",
      "Condition",
      "Gemini",
      "HTTP request",
      "Webhook",
      "Switch",
      "Extract from file",
      "Merge",
      "AI agent",
      "Outlook",
      "Whats app"
    ],
    "nodes": 23,
    "slug": "ai-powered-candidate-shortlisting-automation-for-erpnext-da5a3b",
    "original": "AI-Powered Candidate Shortlisting Automation for ERPNext",
    "id": "NSA-045",
    "stepIcons": [
      "node-webhook.svg",
      "node-switch.svg",
      "node-ai-agent.svg",
      "outlook-0dd583.svg"
    ],
    "nodeTypes": [
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "ERPNext",
        "erpnext-bca6da.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Microsoft Outlook",
        "outlook-0dd583.svg"
      ],
      [
        "WhatsApp Business Cloud",
        "whatsapp-c0ae11.svg"
      ]
    ]
  },
  {
    "title": "Arabic storytelling on Telegram",
    "description": "Generate Arabic-language stories in response to messages sent through Telegram.",
    "category": "Telegram",
    "steps": [
      "Schedule",
      "Chain summarization",
      "OpenAI",
      "Telegram"
    ],
    "tools": [
      "OpenAI",
      "Schedule",
      "Text splitter recursive character text splitter",
      "Chain summarization",
      "Telegram"
    ],
    "nodes": 13,
    "slug": "ai-powered-children-s-arabic-storytelling-on-telegram-92eaf0",
    "original": "AI-Powered Children's Arabic Storytelling on Telegram",
    "id": "NSA-046",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-summarization-chain.svg",
      "openai-96e911.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ]
    ]
  },
  {
    "title": "English storytelling on Telegram",
    "description": "Use OpenAI to create English-language stories delivered in a Telegram conversation.",
    "category": "Telegram",
    "steps": [
      "Schedule",
      "Map fields",
      "OpenAI",
      "Telegram"
    ],
    "tools": [
      "OpenAI",
      "Schedule",
      "Chain summarization",
      "Text splitter recursive character text splitter",
      "Telegram",
      "Map fields"
    ],
    "nodes": 12,
    "slug": "ai-powered-children-s-english-storytelling-on-telegram-with-openai-b0e3d6",
    "original": "AI-Powered Children's English Storytelling on Telegram with OpenAI",
    "id": "NSA-047",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "fa-pen.svg",
      "openai-96e911.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Knowledge-grounded email replies",
    "description": "Summarise an incoming email and retrieve relevant context to prepare a response.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "HTTP request",
      "Google Drive",
      "Vector store qdrant"
    ],
    "tools": [
      "Email read imap",
      "Markdown",
      "OpenAI",
      "Email send",
      "Vector store qdrant",
      "Embeddings open ai",
      "Text classifier",
      "Chain summarization",
      "AI agent",
      "AI chain",
      "Manual start",
      "HTTP request",
      "Google Drive",
      "Document default data loader",
      "Text splitter token splitter",
      "Finish"
    ],
    "nodes": 23,
    "slug": "ai-powered-email-automation-for-business-summarize-respond-with-rag-6d6b51",
    "original": "AI-Powered Email Automation for Business Summarize & Respond with RAG",
    "id": "NSA-048",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "googledrive-f12f3a.svg",
      "qdrant-0b6590.svg"
    ],
    "nodeTypes": [
      [
        "Email Trigger (IMAP)",
        "fa-inbox.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ]
    ]
  },
  {
    "title": "Email reply approval",
    "description": "Prepare an automatic response and route it through a yes-or-no approval step.",
    "category": "Email",
    "steps": [
      "Email read imap",
      "Chain summarization",
      "Gmail",
      "Email send"
    ],
    "tools": [
      "Email read imap",
      "Markdown",
      "OpenAI",
      "Email send",
      "Vector store qdrant",
      "Embeddings open ai",
      "Chain summarization",
      "AI agent",
      "Map fields",
      "Condition",
      "Gmail"
    ],
    "nodes": 12,
    "slug": "ai-powered-email-processing-autoresponder-and-response-approval-yes-no-9bf856",
    "original": "AI-powered email processing autoresponder and response approval (Yes No)",
    "id": "NSA-049",
    "stepIcons": [
      "fa-inbox.svg",
      "node-summarization-chain.svg",
      "gmail-08c365.svg",
      "node-send-mail.svg"
    ],
    "nodeTypes": [
      [
        "Email Trigger (IMAP)",
        "fa-inbox.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ]
    ]
  },
  {
    "title": "Information monitoring to Slack",
    "description": "Monitor web content with Jina, track it in Google Sheets and surface updates in Slack.",
    "category": "Slack",
    "steps": [
      "Schedule",
      "Rss feed read",
      "Text classifier",
      "Google Sheets"
    ],
    "tools": [
      "OpenAI",
      "AI chain",
      "Schedule",
      "Rss feed read",
      "Text classifier",
      "Google Sheets",
      "Slack",
      "Code",
      "Finish",
      "Condition",
      "HTTP request",
      "Map fields"
    ],
    "nodes": 18,
    "slug": "ai-powered-information-monitoring-with-openai-google-sheets-jina-ai-and-sl-dd9317",
    "original": "AI-Powered Information Monitoring with OpenAI, Google Sheets, Jina AI and Slack",
    "id": "NSA-050",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-rss-read.svg",
      "node-text-classifier.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "RSS Read",
        "node-rss-read.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Earnings report Q&A",
    "description": "Retrieve passages from earnings reports to support questions about company results.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "AI agent",
      "Google docs"
    ],
    "tools": [
      "Vector store pinecone",
      "Embeddings google gemini",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Batch items",
      "Manual start",
      "AI agent",
      "Tool vector store",
      "Gemini",
      "OpenAI",
      "Google docs",
      "Google Sheets",
      "Google Drive"
    ],
    "nodes": 15,
    "slug": "ai-powered-rag-workflow-for-stock-earnings-report-analysis-0efdc3",
    "original": "AI-Powered RAG Workflow For Stock Earnings Report Analysis",
    "id": "NSA-051",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-ai-agent.svg",
      "googledocs-a96e00.svg"
    ],
    "nodeTypes": [
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ],
      [
        "Embeddings Google Gemini",
        "google-a15256.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Google Docs",
        "googledocs-a96e00.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ]
    ]
  },
  {
    "title": "Social content distribution",
    "description": "Prepare content for distribution across the social channels configured in the workflow.",
    "category": "AI assistants",
    "steps": [
      "Schedule",
      "HTTP request",
      "Airtable",
      "Finish"
    ],
    "tools": [
      "HTTP request",
      "Code",
      "Markdown",
      "Filter",
      "Finish",
      "Airtable",
      "Linked in",
      "Twitter",
      "Schedule",
      "Merge",
      "OpenAI",
      "Telegram",
      "Wait"
    ],
    "nodes": 19,
    "slug": "ai-powered-social-media-amplifier-11f4ac",
    "original": "AI-Powered Social Media Amplifier",
    "id": "NSA-052",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-http-request.svg",
      "airtable-7eb7cb.svg",
      "node-no-operation.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "LinkedIn",
        "linkedin-f91d8e.svg"
      ],
      [
        "X (Formerly Twitter)",
        "x-51f39b.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ]
    ]
  },
  {
    "title": "WooCommerce support assistant",
    "description": "Use store information to respond to WooCommerce customer support questions.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "HTTP request",
      "Condition",
      "Aggregate"
    ],
    "tools": [
      "Map fields",
      "Condition",
      "Merge",
      "Split items",
      "Aggregate",
      "Memory buffer window",
      "Sub-workflow",
      "Woo commerce",
      "HTTP request",
      "Dhl",
      "OpenAI",
      "Tool workflow",
      "Chat",
      "Respond",
      "Webhook",
      "Code",
      "AI agent"
    ],
    "nodes": 31,
    "slug": "ai-powered-woocommerce-support-agent-ff8d08",
    "original": "AI-powered WooCommerce Support-Agent",
    "id": "NSA-053",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-http-request.svg",
      "node-if.svg",
      "node-aggregate.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "WooCommerce",
        "woocommerce-3ec4eb.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "DHL",
        "dhl-e97cfe.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "YouTube video analysis",
    "description": "Turn video material into a summary and analyse the main points.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Map fields",
      "Code",
      "You tube"
    ],
    "tools": [
      "Webhook",
      "Youtube transcripter",
      "Split items",
      "Respond",
      "Telegram",
      "Map fields",
      "Code",
      "You tube",
      "OpenAI",
      "AI chain",
      "Summarize"
    ],
    "nodes": 12,
    "slug": "ai-powered-youtube-video-summarization-analysis-8799d1",
    "original": "AI-Powered YouTube Video Summarization & Analysis",
    "id": "NSA-054",
    "stepIcons": [
      "node-webhook.svg",
      "fa-pen.svg",
      "node-code.svg",
      "youtube-c7e53e.png"
    ],
    "nodeTypes": [
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "YouTube Transcription",
        "youtube-c7e53e.png"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "YouTube",
        "youtube-c7e53e.png"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Summarize",
        "node-summarize.svg"
      ]
    ]
  },
  {
    "title": "Hugging Face paper digest",
    "description": "Analyse papers from Hugging Face and store the resulting reading notes in Notion.",
    "category": "Notion",
    "steps": [
      "Schedule",
      "Split items",
      "HTTP request",
      "Notion"
    ],
    "tools": [
      "Schedule",
      "Condition",
      "Batch items",
      "Split items",
      "HTTP request",
      "Html",
      "Notion",
      "OpenAI"
    ],
    "nodes": 11,
    "slug": "analyse-papers-from-hugging-face-with-ai-and-store-them-in-notion-df3009",
    "original": "Analyse papers from Hugging Face with AI and store them in Notion",
    "id": "NSA-055",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-split-out.svg",
      "node-http-request.svg",
      "notion-026cad.svg"
    ],
    "nodeTypes": [
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Suspicious email triage",
    "description": "Classify suspicious email content with ChatGPT so messages can be reviewed.",
    "category": "Email",
    "steps": [
      "Gmail trigger",
      "OpenAI",
      "Map fields",
      "Jira"
    ],
    "tools": [
      "Gmail trigger",
      "Microsoft outlook trigger",
      "HTTP request",
      "Map fields",
      "Code",
      "OpenAI",
      "Jira",
      "Convert to file",
      "Condition"
    ],
    "nodes": 19,
    "slug": "analyze-sort-suspicious-email-contents-with-chatgpt-1eb1e5",
    "original": "Analyze & Sort Suspicious Email Contents with ChatGPT",
    "id": "NSA-056",
    "stepIcons": [
      "gmail-08c365.svg",
      "openai-96e911.svg",
      "fa-pen.svg",
      "jira-511c84.svg"
    ],
    "nodeTypes": [
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "Microsoft Outlook Trigger",
        "outlook-0dd583.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Jira Software",
        "jira-511c84.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "Feedback digest for Mattermost",
    "description": "Analyse incoming feedback and post the result to a Mattermost channel.",
    "category": "Integrations",
    "steps": [
      "Typeform trigger",
      "Google cloud natural language",
      "Condition",
      "Mattermost"
    ],
    "tools": [
      "Typeform trigger",
      "Google cloud natural language",
      "Condition",
      "Mattermost",
      "Finish"
    ],
    "nodes": 5,
    "slug": "analyze-feedback-and-send-a-message-on-mattermost-534fab",
    "original": "Analyze feedback and send a message on Mattermost",
    "id": "NSA-057",
    "stepIcons": [
      "typeform-749235.svg",
      "googlecloudnaturallanguage-8de54d.png",
      "node-if.svg",
      "mattermost-a6e07b.svg"
    ],
    "nodeTypes": [
      [
        "Typeform Trigger",
        "typeform-749235.svg"
      ],
      [
        "Google Cloud Natural Language",
        "googlecloudnaturallanguage-8de54d.png"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Mattermost",
        "mattermost-a6e07b.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ]
    ]
  },
  {
    "title": "AWS feedback analysis",
    "description": "Process feedback with Amazon Comprehend and send the analysis to Mattermost.",
    "category": "Integrations",
    "steps": [
      "Typeform trigger",
      "Aws comprehend",
      "Condition",
      "Mattermost"
    ],
    "tools": [
      "Mattermost",
      "Finish",
      "Condition",
      "Aws comprehend",
      "Typeform trigger"
    ],
    "nodes": 5,
    "slug": "analyze-feedback-using-aws-comprehend-and-send-it-to-a-mattermost-channel-e44bc4",
    "original": "Analyze feedback using AWS Comprehend and send it to a Mattermost channel",
    "id": "NSA-058",
    "stepIcons": [
      "typeform-749235.svg",
      "comprehend-9cb78e.svg",
      "node-if.svg",
      "mattermost-a6e07b.svg"
    ],
    "nodeTypes": [
      [
        "Mattermost",
        "mattermost-a6e07b.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "AWS Comprehend",
        "comprehend-9cb78e.svg"
      ],
      [
        "Typeform Trigger",
        "typeform-749235.svg"
      ]
    ]
  },
  {
    "title": "Visual email review",
    "description": "Use ChatGPT Vision to inspect suspicious email content and assist a reviewer.",
    "category": "Email",
    "steps": [
      "Gmail trigger",
      "HTTP request",
      "Jira",
      "Jira"
    ],
    "tools": [
      "Gmail trigger",
      "Microsoft outlook trigger",
      "HTTP request",
      "Map fields",
      "Code",
      "OpenAI",
      "Jira"
    ],
    "nodes": 13,
    "slug": "analyze-suspicious-email-contents-with-chatgpt-vision-72eabe",
    "original": "Analyze Suspicious Email Contents with ChatGPT Vision",
    "id": "NSA-059",
    "stepIcons": [
      "gmail-08c365.svg",
      "node-http-request.svg",
      "jira-511c84.svg",
      "jira-511c84.svg"
    ],
    "nodeTypes": [
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "Microsoft Outlook Trigger",
        "outlook-0dd583.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Jira Software",
        "jira-511c84.svg"
      ]
    ]
  },
  {
    "title": "TradingView chart review",
    "description": "Pass a chart from a Chrome extension to n8n for visual analysis with OpenAI.",
    "category": "Research & analytics",
    "steps": [
      "Webhook",
      "OpenAI",
      "Respond"
    ],
    "tools": [
      "Webhook",
      "OpenAI",
      "Respond"
    ],
    "nodes": 3,
    "slug": "analyze-tradingview-com-charts-with-chrome-extension-n8n-and-openai-feb501",
    "original": "Analyze tradingview.com charts with Chrome extension, n8n and OpenAI",
    "id": "NSA-060",
    "stepIcons": [
      "node-webhook.svg",
      "openai-96e911.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ]
    ]
  },
  {
    "title": "Telegram personal assistant",
    "description": "Handle text and voice requests in a Telegram conversation with a personal assistant.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Map fields",
      "Telegram",
      "OpenAI"
    ],
    "tools": [
      "Google calendar tool",
      "Memory buffer window",
      "Gmail tool",
      "OpenAI",
      "Telegram trigger",
      "Telegram",
      "Condition",
      "Map fields",
      "AI agent",
      "Baserow tool"
    ],
    "nodes": 13,
    "slug": "angie-personal-ai-assistant-with-telegram-voice-and-text-45bdbb",
    "original": "Angie, Personal AI Assistant with Telegram Voice and Text",
    "id": "NSA-061",
    "stepIcons": [
      "telegram-20080e.svg",
      "fa-pen.svg",
      "telegram-20080e.svg",
      "openai-96e911.svg"
    ],
    "nodeTypes": [
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Baserow",
        "baserow-d3e82e.svg"
      ]
    ]
  },
  {
    "title": "API schema extraction",
    "description": "Extract an API schema to make its structure available for subsequent processing.",
    "category": "Integrations",
    "steps": [
      "Sub-workflow",
      "Filter",
      "Text classifier",
      "Vector store qdrant"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Split items",
      "Text splitter recursive character text splitter",
      "Map fields",
      "Document default data loader",
      "Sub-workflow",
      "Execution data",
      "Switch",
      "Gemini",
      "Filter",
      "Batch items",
      "Embeddings google gemini",
      "Text classifier",
      "Vector store qdrant",
      "Extract fields",
      "Wait",
      "Remove duplicates",
      "Run workflow",
      "Condition",
      "Aggregate",
      "Code",
      "Google Sheets",
      "Google Drive"
    ],
    "nodes": 82,
    "slug": "api-schema-extractor-f9d1d2",
    "original": "API Schema Extractor",
    "id": "NSA-062",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-filter.svg",
      "node-text-classifier.svg",
      "qdrant-0b6590.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Execution Data",
        "node-execution-data.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Embeddings Google Gemini",
        "google-a15256.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Remove Duplicates",
        "node-remove-duplicates.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ]
    ]
  },
  {
    "title": "Human escalation for AI answers",
    "description": "Hand a question to a person when the assistant needs help producing an answer.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Condition",
      "Slack",
      "Code"
    ],
    "tools": [
      "Memory buffer window",
      "Tool workflow",
      "Sub-workflow",
      "Chat",
      "Code",
      "AI agent",
      "Condition",
      "Slack",
      "OpenAI"
    ],
    "nodes": 10,
    "slug": "ask-a-human-for-help-when-the-ai-doesnt-know-the-answer-f23452",
    "original": "Ask a human for help when the AI doesn’t know the answer",
    "id": "NSA-063",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-if.svg",
      "slack-ab55ca.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "PDF question answering",
    "description": "Ask questions about a PDF and use its contents as the assistant’s context.",
    "category": "Documents",
    "steps": [
      "Manual start",
      "Map fields",
      "Google Drive",
      "Vector store pinecone"
    ],
    "tools": [
      "Google Drive",
      "Text splitter recursive character text splitter",
      "Embeddings open ai",
      "Document default data loader",
      "Chain retrieval qa",
      "OpenAI",
      "Retriever vector store",
      "Vector store pinecone",
      "Chat",
      "Manual start",
      "Map fields"
    ],
    "nodes": 13,
    "slug": "ask-questions-about-a-pdf-using-ai-e92b13",
    "original": "Ask questions about a PDF using AI",
    "id": "NSA-064",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "googledrive-f12f3a.svg",
      "pinecone-411e41.svg"
    ],
    "nodeTypes": [
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Vector Store Retriever",
        "node-vector-store-retriever.svg"
      ],
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Google Sheets publishing queue",
    "description": "Turn entries in a spreadsheet into blog posts for publication.",
    "category": "Drive & Sheets",
    "steps": [
      "Schedule",
      "Code",
      "Code",
      "Google Sheets"
    ],
    "tools": [
      "Map fields",
      "Schedule",
      "Manual start",
      "Google Sheets",
      "Code",
      "OpenAI",
      "Condition",
      "AI chain",
      "HTTP request"
    ],
    "nodes": 22,
    "slug": "author-and-publish-blog-posts-from-google-sheets-7390bb",
    "original": "Author and Publish Blog Posts From Google Sheets",
    "id": "NSA-065",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-code.svg",
      "node-code.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "WordPress category assignment",
    "description": "Read an article and use AI to select a suitable WordPress category.",
    "category": "WordPress",
    "steps": [
      "Manual start",
      "Wordpress",
      "AI agent",
      "Wordpress"
    ],
    "tools": [
      "Manual start",
      "Wordpress",
      "OpenAI",
      "AI agent"
    ],
    "nodes": 5,
    "slug": "auto-categorize-blog-posts-in-wordpress-using-ai-e23cae",
    "original": "Auto-Categorize blog posts in WordPress using AI",
    "id": "NSA-066",
    "stepIcons": [
      "node-manual-trigger.svg",
      "wordpress-58b5b7.svg",
      "node-ai-agent.svg",
      "wordpress-58b5b7.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Wordpress",
        "wordpress-58b5b7.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "n8n workflow documentation",
    "description": "Generate developer documentation from workflow definitions and present it with Docsify.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Switch",
      "Merge",
      "Code"
    ],
    "tools": [
      "Map fields",
      "Convert to file",
      "Condition",
      "Extract from file",
      "Html",
      "Sort",
      "Switch",
      "Read write file",
      "Respond",
      "n8n",
      "AI chain",
      "OpenAI",
      "Structured output",
      "Output parser autofixing",
      "Finish",
      "Merge",
      "Execute command",
      "Code",
      "Webhook"
    ],
    "nodes": 48,
    "slug": "auto-generate-documentation-for-n8n-workflows-with-gpt-and-docsify-4d58a0",
    "original": "Auto-generate documentation for n8n workflows with GPT and Docsify",
    "id": "NSA-067",
    "stepIcons": [
      "node-webhook.svg",
      "node-switch.svg",
      "node-merge.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Sort",
        "node-sort.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Read/Write Files from Disk",
        "node-read-write-files-from-disk.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "n8n",
        "node-n8n.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Execute Command",
        "node-execute-command.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ]
    ]
  },
  {
    "title": "Incoming Gmail labels",
    "description": "Classify new messages and apply labels so a Gmail inbox is easier to navigate.",
    "category": "Email",
    "steps": [
      "Gmail trigger",
      "AI chain",
      "Merge",
      "Gmail"
    ],
    "tools": [
      "Gmail trigger",
      "Gmail",
      "Map fields",
      "Split items",
      "Merge",
      "Aggregate",
      "AI chain",
      "Structured output",
      "OpenAI"
    ],
    "nodes": 11,
    "slug": "auto-label-incoming-gmail-messages-with-ai-nodes-4f4852",
    "original": "Auto-label incoming Gmail messages with AI nodes",
    "id": "NSA-068",
    "stepIcons": [
      "gmail-08c365.svg",
      "node-basic-llm-chain.svg",
      "node-merge.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "WordPress post tagging",
    "description": "Suggest and apply relevant tags to blog posts in WordPress.",
    "category": "WordPress",
    "steps": [
      "Sub-workflow",
      "HTTP request",
      "Condition",
      "Aggregate"
    ],
    "tools": [
      "OpenAI",
      "Output parser autofixing",
      "Structured output",
      "Rss feed read trigger",
      "Map fields",
      "Split items",
      "Batch items",
      "HTTP request",
      "Filter",
      "Aggregate",
      "Condition",
      "Code",
      "Wordpress",
      "Sub-workflow",
      "Run workflow",
      "AI chain"
    ],
    "nodes": 22,
    "slug": "auto-tag-blog-posts-in-wordpress-with-ai-ca0576",
    "original": "Auto-Tag Blog Posts in WordPress with AI",
    "id": "NSA-069",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-http-request.svg",
      "node-if.svg",
      "node-aggregate.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "RSS Feed Trigger",
        "node-rss-feed-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Wordpress",
        "wordpress-58b5b7.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Brand-voice blog drafting",
    "description": "Generate article drafts using the writing style supplied to the workflow.",
    "category": "WordPress",
    "steps": [
      "Manual start",
      "Limit",
      "AI chain",
      "Wordpress"
    ],
    "tools": [
      "Manual start",
      "OpenAI",
      "Extract fields",
      "HTTP request",
      "Html",
      "Split items",
      "Limit",
      "Aggregate",
      "Merge",
      "Wordpress",
      "AI chain",
      "Markdown",
      "Map fields"
    ],
    "nodes": 18,
    "slug": "automate-blog-creation-in-brand-voice-with-ai-7779a1",
    "original": "Automate Blog Creation in Brand Voice with AI",
    "id": "NSA-070",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-limit.svg",
      "node-basic-llm-chain.svg",
      "wordpress-58b5b7.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Wordpress",
        "wordpress-58b5b7.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Competitor research notebook",
    "description": "Gather competitor information with Exa and organise the findings in Notion.",
    "category": "Notion",
    "steps": [
      "Manual start",
      "Map fields",
      "Batch items",
      "Wait"
    ],
    "tools": [
      "Manual start",
      "OpenAI",
      "Tool http request",
      "Structured output",
      "Remove duplicates",
      "Map fields",
      "Split items",
      "Notion",
      "Limit",
      "Batch items",
      "HTTP request",
      "Wait",
      "AI agent"
    ],
    "nodes": 30,
    "slug": "automate-competitor-research-with-exa-ai-notion-and-ai-agents-fcdd18",
    "original": "Automate Competitor Research with Exa.ai, Notion and AI Agents",
    "id": "NSA-071",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "fa-th-large.svg",
      "node-wait.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Remove Duplicates",
        "node-remove-duplicates.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "DeepSeek WordPress drafts",
    "description": "Use DeepSeek R1 to generate content for a WordPress publishing workflow.",
    "category": "WordPress",
    "steps": [
      "Manual start",
      "Map fields",
      "OpenAI",
      "Google Sheets"
    ],
    "tools": [
      "Manual start",
      "Google Sheets",
      "Map fields",
      "Wordpress",
      "HTTP request",
      "OpenAI"
    ],
    "nodes": 10,
    "slug": "automate-content-generator-for-wordpress-with-deepseek-r1-3dded4",
    "original": "Automate Content Generator for WordPress with DeepSeek R1",
    "id": "NSA-072",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "openai-96e911.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Wordpress",
        "wordpress-58b5b7.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Support request routing",
    "description": "Classify customer issues and route each request to the appropriate resolution path.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Aggregate",
      "Text classifier",
      "Jira"
    ],
    "tools": [
      "OpenAI",
      "Schedule",
      "Jira",
      "Aggregate",
      "Map fields",
      "Condition",
      "Structured output",
      "Slack",
      "Run workflow",
      "Sub-workflow",
      "Sentiment analysis",
      "AI agent",
      "AI chain",
      "Jira tool",
      "Notion tool",
      "Text classifier"
    ],
    "nodes": 29,
    "slug": "automate-customer-support-issue-resolution-using-ai-text-classifier-477e61",
    "original": "Automate Customer Support Issue Resolution using AI Text Classifier",
    "id": "NSA-073",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-aggregate.svg",
      "node-text-classifier.svg",
      "jira-511c84.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Jira Software",
        "jira-511c84.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Sentiment Analysis",
        "node-sentiment-analysis.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ]
    ]
  },
  {
    "title": "Image validation",
    "description": "Inspect images with a vision model against the checks configured in the workflow.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Split items",
      "Google Drive",
      "AI chain"
    ],
    "tools": [
      "Manual start",
      "Structured output",
      "Map fields",
      "Split items",
      "Google Drive",
      "Edit image",
      "AI chain",
      "Gemini"
    ],
    "nodes": 8,
    "slug": "automate-image-validation-tasks-using-ai-vision-411de0",
    "original": "Automate Image Validation Tasks using AI Vision",
    "id": "NSA-074",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-split-out.svg",
      "googledrive-f12f3a.svg",
      "node-basic-llm-chain.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ]
    ]
  },
  {
    "title": "LinkedIn outreach preparation",
    "description": "Use contacts in Notion and OpenAI to prepare a LinkedIn outreach workflow.",
    "category": "Notion",
    "steps": [
      "Schedule",
      "Aggregate",
      "Merge",
      "Notion"
    ],
    "tools": [
      "Schedule",
      "Notion",
      "Linked in",
      "Merge",
      "HTTP request",
      "OpenAI",
      "Aggregate"
    ],
    "nodes": 9,
    "slug": "automate-linkedin-outreach-with-notion-and-openai-3f6b28",
    "original": "Automate LinkedIn Outreach with Notion and OpenAI",
    "id": "NSA-075",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-aggregate.svg",
      "node-merge.svg",
      "notion-026cad.svg"
    ],
    "nodeTypes": [
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "LinkedIn",
        "linkedin-f91d8e.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ]
    ]
  },
  {
    "title": "Pinterest content insights",
    "description": "Analyse Pinterest data and turn the findings into ideas for future posts.",
    "category": "Integrations",
    "steps": [
      "Schedule",
      "Code",
      "AI agent",
      "Gmail"
    ],
    "tools": [
      "OpenAI",
      "Airtable tool",
      "Schedule",
      "HTTP request",
      "Code",
      "Airtable",
      "AI agent",
      "Chain summarization",
      "Gmail"
    ],
    "nodes": 10,
    "slug": "automate-pinterest-analysis-ai-powered-content-suggestions-with-pinterest-69f79d",
    "original": "Automate Pinterest Analysis & AI-Powered Content Suggestions With Pinterest API",
    "id": "NSA-076",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-code.svg",
      "node-ai-agent.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ]
    ]
  },
  {
    "title": "Sales meeting briefs on WhatsApp",
    "description": "Combine Apify research with AI summaries and deliver meeting preparation notes through WhatsApp.",
    "category": "WhatsApp",
    "steps": [
      "Sub-workflow",
      "HTTP request",
      "Map fields",
      "Map fields"
    ],
    "tools": [
      "Gmail",
      "Map fields",
      "Google calendar",
      "OpenAI",
      "Extract fields",
      "Sub-workflow",
      "Whats app",
      "Schedule",
      "Switch",
      "Condition",
      "Split items",
      "Run workflow",
      "Merge",
      "Aggregate",
      "Html",
      "HTTP request",
      "AI chain"
    ],
    "nodes": 47,
    "slug": "automate-sales-meeting-prep-with-ai-apify-sent-to-whatsapp-6be1f8",
    "original": "Automate Sales Meeting Prep with AI & APIFY Sent To WhatsApp",
    "id": "NSA-077",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-http-request.svg",
      "fa-pen.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "WhatsApp Business Cloud",
        "whatsapp-c0ae11.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Screenshot analysis",
    "description": "Capture web pages with URLbox and pass the screenshots to a vision model.",
    "category": "Integrations",
    "steps": [
      "Manual start",
      "Map fields",
      "HTTP request",
      "OpenAI"
    ],
    "tools": [
      "Map fields",
      "HTTP request",
      "OpenAI",
      "Merge",
      "Manual start"
    ],
    "nodes": 5,
    "slug": "automate-screenshots-with-urlbox-analyze-them-with-ai-160f1b",
    "original": "Automate Screenshots with URLbox & Analyze them with AI",
    "id": "NSA-078",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-http-request.svg",
      "openai-96e911.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ]
    ]
  },
  {
    "title": "Security alert enrichment",
    "description": "Add MITRE ATT&CK reference context to alerts for a Zendesk investigation.",
    "category": "Integrations",
    "steps": [
      "Manual start",
      "Google Drive",
      "Split items",
      "Vector store qdrant"
    ],
    "tools": [
      "Chat",
      "AI agent",
      "OpenAI",
      "Split items",
      "Embeddings open ai",
      "Document default data loader",
      "Text splitter token splitter",
      "Memory buffer window",
      "Extract from file",
      "Manual start",
      "Batch items",
      "Structured output",
      "Google Drive",
      "Vector store qdrant",
      "Zendesk",
      "Finish"
    ],
    "nodes": 23,
    "slug": "automate-siem-alert-enrichment-with-mitre-att-ck-qdrant-zendesk-in-n8n-ad176e",
    "original": "Automate SIEM Alert Enrichment with MITRE ATT&CK, Qdrant & Zendesk in n8n",
    "id": "NSA-079",
    "stepIcons": [
      "node-manual-trigger.svg",
      "googledrive-f12f3a.svg",
      "node-split-out.svg",
      "qdrant-0b6590.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Zendesk",
        "zendesk-061b10.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ]
    ]
  },
  {
    "title": "Testimonial collection in Strapi",
    "description": "Process testimonial submissions and organise the resulting records in Strapi.",
    "category": "Integrations",
    "steps": [
      "Webhook",
      "Map fields",
      "Condition",
      "Strapi"
    ],
    "tools": [
      "Map fields",
      "Strapi",
      "Interval",
      "Condition",
      "Twitter",
      "Webhook",
      "Google cloud natural language",
      "Merge"
    ],
    "nodes": 14,
    "slug": "automate-testimonials-in-strapi-with-n8n-94700c",
    "original": "Automate testimonials in Strapi with n8n",
    "id": "NSA-080",
    "stepIcons": [
      "node-webhook.svg",
      "fa-pen.svg",
      "node-if.svg",
      "strapi-185339.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Strapi",
        "strapi-185339.svg"
      ],
      [
        "Interval",
        "fa-hourglass.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "X (Formerly Twitter)",
        "x-51f39b.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Google Cloud Natural Language",
        "googlecloudnaturallanguage-8de54d.png"
      ],
      [
        "Merge",
        "node-merge.svg"
      ]
    ]
  },
  {
    "title": "Request-for-proposal assistant",
    "description": "Use OpenAI Assistants to support the preparation of a response to an RFP.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Map fields",
      "Batch items",
      "Slack"
    ],
    "tools": [
      "Extract from file",
      "Output parser item list",
      "Batch items",
      "Map fields",
      "Google docs",
      "OpenAI",
      "Slack",
      "Gmail",
      "Webhook",
      "AI chain"
    ],
    "nodes": 13,
    "slug": "automate-your-rfp-process-with-openai-assistants-33a2ad",
    "original": "Automate Your RFP Process with OpenAI Assistants",
    "id": "NSA-081",
    "stepIcons": [
      "node-webhook.svg",
      "fa-pen.svg",
      "fa-th-large.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Item List Output Parser",
        "node-item-list-output-parser.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Google Docs",
        "googledocs-a96e00.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Telegram image analysis",
    "description": "Analyse an image received in Telegram and reply in the same conversation.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Switch",
      "OpenAI",
      "Telegram"
    ],
    "tools": [
      "Telegram trigger",
      "Telegram",
      "Wait",
      "OpenAI",
      "Switch"
    ],
    "nodes": 6,
    "slug": "automated-ai-image-analysis-and-response-via-telegram-ac233a",
    "original": "Automated AI image analysis and response via Telegram",
    "id": "NSA-082",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-switch.svg",
      "openai-96e911.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Model fine-tuning from Drive",
    "description": "Use training files from Google Drive to coordinate an OpenAI fine-tuning workflow.",
    "category": "Drive & Sheets",
    "steps": [
      "Manual start",
      "Google Drive",
      "OpenAI",
      "OpenAI"
    ],
    "tools": [
      "Manual start",
      "Google Drive",
      "AI agent",
      "Chat",
      "OpenAI",
      "HTTP request"
    ],
    "nodes": 7,
    "slug": "automated-end-to-end-fine-tuning-of-openai-models-with-google-drive-integr-6ca866",
    "original": "Automated End-to-End Fine-Tuning of OpenAI Models with Google Drive Integration",
    "id": "NSA-083",
    "stepIcons": [
      "node-manual-trigger.svg",
      "googledrive-f12f3a.svg",
      "openai-96e911.svg",
      "openai-96e911.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Drive image background removal",
    "description": "Process images from Google Drive and produce versions with their backgrounds removed.",
    "category": "Drive & Sheets",
    "steps": [
      "Google drive trigger",
      "Merge",
      "Condition",
      "Google Drive"
    ],
    "tools": [
      "Map fields",
      "HTTP request",
      "Split items",
      "Google Drive",
      "Merge",
      "Edit image",
      "Google drive trigger",
      "Condition",
      "Batch items"
    ],
    "nodes": 12,
    "slug": "automatic-background-removal-for-images-in-google-drive-d363e9",
    "original": "Automatic Background Removal for Images in Google Drive",
    "id": "NSA-084",
    "stepIcons": [
      "googledrive-f12f3a.svg",
      "node-merge.svg",
      "node-if.svg",
      "googledrive-f12f3a.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ],
      [
        "Google Drive Trigger",
        "googledrive-f12f3a.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ]
    ]
  },
  {
    "title": "Web research crawler",
    "description": "Follow links, retrieve page content and organise the material for research.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Supabase",
      "Merge",
      "Supabase"
    ],
    "tools": [
      "Tool workflow",
      "OpenAI",
      "Structured output",
      "Map fields",
      "Manual start",
      "Supabase",
      "Merge",
      "Markdown",
      "Html",
      "Split items",
      "Remove duplicates",
      "Filter",
      "Aggregate",
      "HTTP request",
      "AI agent"
    ],
    "nodes": 28,
    "slug": "autonomous-ai-crawler-5b517b",
    "original": "Autonomous AI crawler",
    "id": "NSA-085",
    "stepIcons": [
      "node-manual-trigger.svg",
      "supabase-04d9c7.svg",
      "node-merge.svg",
      "supabase-04d9c7.svg"
    ],
    "nodeTypes": [
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Supabase",
        "supabase-04d9c7.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Remove Duplicates",
        "node-remove-duplicates.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "BambooHR policy assistant",
    "description": "Answer staff questions using company policy and benefits information from BambooHR.",
    "category": "People & hiring",
    "steps": [
      "Sub-workflow",
      "Aggregate",
      "Filter",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "Document default data loader",
      "Embeddings open ai",
      "Text splitter recursive character text splitter",
      "Memory buffer window",
      "OpenAI",
      "Tool vector store",
      "Tool workflow",
      "Output parser autofixing",
      "Structured output",
      "Bamboo hr",
      "Filter",
      "Split items",
      "Vector store supabase",
      "Chat",
      "Sub-workflow",
      "Text classifier",
      "Map fields",
      "Aggregate",
      "Extract fields",
      "AI chain",
      "AI agent"
    ],
    "nodes": 39,
    "slug": "bamboohr-ai-powered-company-policies-and-benefits-chatbot-a4142f",
    "original": "BambooHR AI-Powered Company Policies and Benefits Chatbot",
    "id": "NSA-086",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-aggregate.svg",
      "node-filter.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "BambooHR",
        "bamboohr-766cea.png"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Supabase Vector Store",
        "supabase-04d9c7.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Gmail API labelling",
    "description": "Use OpenAI classification and the Gmail API to label incoming email.",
    "category": "Email",
    "steps": [
      "Gmail trigger",
      "Wait",
      "AI agent"
    ],
    "tools": [
      "Gmail trigger",
      "OpenAI",
      "Gmail tool",
      "AI agent",
      "Memory buffer window",
      "Wait"
    ],
    "nodes": 9,
    "slug": "basic-automatic-gmail-email-labelling-with-openai-and-gmail-api-938676",
    "original": "Basic Automatic Gmail Email Labelling with OpenAI and Gmail API",
    "id": "NSA-087",
    "stepIcons": [
      "gmail-08c365.svg",
      "node-wait.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ]
    ]
  },
  {
    "title": "Bitrix24 webhook chatbot",
    "description": "Connect Bitrix24 chat events to a webhook-driven response workflow.",
    "category": "Integrations",
    "steps": [
      "Webhook",
      "Condition",
      "Switch",
      "HTTP request"
    ],
    "tools": [
      "Webhook",
      "Map fields",
      "Condition",
      "Switch",
      "Function",
      "HTTP request",
      "Finish",
      "Respond"
    ],
    "nodes": 13,
    "slug": "bitrix24-chatbot-application-workflow-example-with-webhook-integration-f3d62e",
    "original": "Bitrix24 Chatbot Application Workflow example with Webhook Integration",
    "id": "NSA-088",
    "stepIcons": [
      "node-webhook.svg",
      "node-if.svg",
      "node-switch.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Function",
        "fa-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ]
    ]
  },
  {
    "title": "Document study notes",
    "description": "Break documents into study material using Mistral and Qdrant retrieval.",
    "category": "Documents",
    "steps": [
      "Local file trigger",
      "Map fields",
      "AI chain",
      "Wait"
    ],
    "tools": [
      "Local file trigger",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Embeddings mistral cloud",
      "Lm chat mistral cloud",
      "Map fields",
      "Merge",
      "Split items",
      "Batch items",
      "Output parser item list",
      "Retriever vector store",
      "Vector store qdrant",
      "Aggregate",
      "Chain retrieval qa",
      "Wait",
      "AI chain",
      "Convert to file",
      "Read write file",
      "Switch",
      "Extract from file",
      "Chain summarization"
    ],
    "nodes": 35,
    "slug": "breakdown-documents-into-study-notes-using-templating-mistralai-and-qdrant-1670ee",
    "original": "Breakdown Documents into Study Notes using Templating MistralAI and Qdrant",
    "id": "NSA-089",
    "stepIcons": [
      "node-local-file-trigger.svg",
      "fa-pen.svg",
      "node-basic-llm-chain.svg",
      "node-wait.svg"
    ],
    "nodeTypes": [
      [
        "Local File Trigger",
        "node-local-file-trigger.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Embeddings Mistral Cloud",
        "mistral-a6b05b.svg"
      ],
      [
        "Mistral Cloud Chat Model",
        "mistral-a6b05b.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Item List Output Parser",
        "node-item-list-output-parser.svg"
      ],
      [
        "Vector Store Retriever",
        "node-vector-store-retriever.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "Read/Write Files from Disk",
        "node-read-write-files-from-disk.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ]
    ]
  },
  {
    "title": "Financial document assistant",
    "description": "Index financial documents in Qdrant and use Mistral to answer questions about them.",
    "category": "Research & analytics",
    "steps": [
      "Local file trigger",
      "Switch",
      "Condition",
      "Map fields"
    ],
    "tools": [
      "Local file trigger",
      "Manual start",
      "Map fields",
      "Read write file",
      "Embeddings mistral cloud",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Chat",
      "Chain retrieval qa",
      "Lm chat mistral cloud",
      "Retriever vector store",
      "HTTP request",
      "Condition",
      "Switch",
      "Vector store qdrant"
    ],
    "nodes": 23,
    "slug": "build-a-financial-documents-assistant-using-qdrant-and-mistral-ai-ee125d",
    "original": "Build a Financial Documents Assistant using Qdrant and Mistral.ai",
    "id": "NSA-090",
    "stepIcons": [
      "node-local-file-trigger.svg",
      "node-switch.svg",
      "node-if.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Local File Trigger",
        "node-local-file-trigger.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Read/Write Files from Disk",
        "node-read-write-files-from-disk.svg"
      ],
      [
        "Embeddings Mistral Cloud",
        "mistral-a6b05b.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "Mistral Cloud Chat Model",
        "mistral-a6b05b.svg"
      ],
      [
        "Vector Store Retriever",
        "node-vector-store-retriever.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ]
    ]
  },
  {
    "title": "Tax code reference assistant",
    "description": "Retrieve passages from the supplied tax code collection for a question-answering assistant.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Extract from file",
      "Batch items",
      "Wait"
    ],
    "tools": [
      "Manual start",
      "Embeddings mistral cloud",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "HTTP request",
      "Compression",
      "Split items",
      "Extract from file",
      "Map fields",
      "Sub-workflow",
      "Batch items",
      "Filter",
      "Vector store qdrant",
      "AI agent",
      "Memory buffer window",
      "Chat",
      "OpenAI",
      "Wait",
      "Tool workflow",
      "Switch"
    ],
    "nodes": 31,
    "slug": "build-a-tax-code-assistant-with-qdrant-mistral-ai-and-openai-4375cc",
    "original": "Build a Tax Code Assistant with Qdrant, Mistral.ai and OpenAI",
    "id": "NSA-091",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-extract-from-file.svg",
      "fa-th-large.svg",
      "node-wait.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Embeddings Mistral Cloud",
        "mistral-a6b05b.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Compression",
        "node-compression.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Google Drive file assistant",
    "description": "Connect Drive files to an OpenAI assistant so they can be used in conversations.",
    "category": "Drive & Sheets",
    "steps": [
      "Manual start",
      "Google Drive",
      "OpenAI"
    ],
    "tools": [
      "Manual start",
      "Google Drive",
      "Chat",
      "Memory buffer window",
      "OpenAI"
    ],
    "nodes": 8,
    "slug": "build-an-openai-assistant-with-google-drive-integration-4f3298",
    "original": "Build an OpenAI Assistant with Google Drive Integration",
    "id": "NSA-092",
    "stepIcons": [
      "node-manual-trigger.svg",
      "googledrive-f12f3a.svg",
      "openai-96e911.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Visual image search",
    "description": "Identify objects in images and make the resulting records searchable through Elasticsearch.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Split items",
      "HTTP request",
      "Elasticsearch"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Split items",
      "Filter",
      "Edit image",
      "Map fields",
      "Elasticsearch"
    ],
    "nodes": 10,
    "slug": "build-your-own-image-search-using-ai-object-detection-cdn-and-elasticsearc-d18756",
    "original": "Build Your Own Image Search Using AI Object Detection, CDN and ElasticSearch",
    "id": "NSA-093",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-split-out.svg",
      "node-http-request.svg",
      "elasticsearch-28a365.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Elasticsearch",
        "elasticsearch-28a365.svg"
      ]
    ]
  },
  {
    "title": "Movie recommendation chat",
    "description": "Use a Qdrant collection and OpenAI to retrieve films in response to a chat request.",
    "category": "Research & analytics",
    "steps": [
      "Sub-workflow",
      "Merge",
      "Split items",
      "Aggregate"
    ],
    "tools": [
      "Manual start",
      "Github",
      "Extract from file",
      "Embeddings open ai",
      "Document default data loader",
      "Text splitter token splitter",
      "Vector store qdrant",
      "Chat",
      "OpenAI",
      "Tool workflow",
      "Memory buffer window",
      "Sub-workflow",
      "Merge",
      "Split items",
      "Aggregate",
      "AI agent",
      "HTTP request",
      "Map fields"
    ],
    "nodes": 25,
    "slug": "building-rag-chatbot-for-movie-recommendations-with-qdrant-and-openai-c7583d",
    "original": "Building RAG Chatbot for Movie Recommendations with Qdrant and OpenAI",
    "id": "NSA-094",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-merge.svg",
      "node-split-out.svg",
      "node-aggregate.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "GitHub",
        "github-245f12.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "WhatsApp chatbot starter",
    "description": "Receive incoming WhatsApp messages and send them through a basic chat workflow.",
    "category": "WhatsApp",
    "steps": [
      "Whats app trigger",
      "Switch",
      "AI agent",
      "Whats app"
    ],
    "tools": [
      "Whats app trigger",
      "OpenAI",
      "Memory buffer window",
      "Tool vector store",
      "Embeddings open ai",
      "Manual start",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Extract from file",
      "HTTP request",
      "Whats app",
      "Vector store in memory",
      "Switch",
      "AI agent"
    ],
    "nodes": 18,
    "slug": "building-your-first-whatsapp-chatbot-107d1c",
    "original": "Building Your First WhatsApp Chatbot",
    "id": "NSA-095",
    "stepIcons": [
      "whatsapp-c0ae11.svg",
      "node-switch.svg",
      "node-ai-agent.svg",
      "whatsapp-c0ae11.svg"
    ],
    "nodeTypes": [
      [
        "WhatsApp Trigger",
        "whatsapp-c0ae11.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "WhatsApp Business Cloud",
        "whatsapp-c0ae11.svg"
      ],
      [
        "Simple Vector Store",
        "node-simple-vector-store.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "PostgreSQL-backed chat assistant",
    "description": "Give an OpenAI assistant persistent conversation memory and tools for API calls.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "Condition",
      "OpenAI",
      "Map fields"
    ],
    "tools": [
      "Condition",
      "Map fields",
      "OpenAI",
      "Chat",
      "Memory postgres chat",
      "My sql tool",
      "Tool http request"
    ],
    "nodes": 11,
    "slug": "chat-assistant-openai-assistant-with-postgres-memory-and-api-calling-capab-3a30e4",
    "original": "Chat Assistant (OpenAI assistant) with Postgres Memory And API Calling capabilities",
    "id": "NSA-096",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-if.svg",
      "openai-96e911.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "If",
        "node-if.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Postgres Chat Memory",
        "postgres-f533f1.svg"
      ],
      [
        "MySQL",
        "mysql-2257e4.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ]
    ]
  },
  {
    "title": "Spreadsheet question answering",
    "description": "Ask questions in natural language about data held in a Google Sheet.",
    "category": "Drive & Sheets",
    "steps": [
      "Sub-workflow",
      "Google Sheets",
      "Switch",
      "Code"
    ],
    "tools": [
      "Sub-workflow",
      "Google Sheets",
      "Map fields",
      "Code",
      "Tool workflow",
      "Filter",
      "Switch",
      "OpenAI",
      "Chat",
      "AI agent"
    ],
    "nodes": 14,
    "slug": "chat-with-a-google-sheet-using-ai-03cbab",
    "original": "Chat with a Google Sheet using AI",
    "id": "NSA-097",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "googlesheets-292b17.svg",
      "node-switch.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "GitHub API documentation chat",
    "description": "Retrieve relevant GitHub API documentation with Pinecone and use it in OpenAI answers.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "HTTP request",
      "Vector store pinecone"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Vector store pinecone",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Chat",
      "AI agent",
      "OpenAI",
      "Memory buffer window",
      "Tool vector store",
      "Embeddings open ai"
    ],
    "nodes": 14,
    "slug": "chat-with-github-api-documentation-rag-powered-chatbot-with-pinecone-opena-6e7f0d",
    "original": "Chat with GitHub API Documentation RAG-Powered Chatbot with Pinecone & OpenAI",
    "id": "NSA-098",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "pinecone-411e41.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "Local model chat with Ollama",
    "description": "Run a chat interface in n8n using a model hosted in Ollama.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "AI chain"
    ],
    "tools": [
      "Chat",
      "Lm chat ollama",
      "AI chain"
    ],
    "nodes": 3,
    "slug": "chat-with-local-llms-using-n8n-and-ollama-89db65",
    "original": "Chat with local LLMs using n8n and Ollama",
    "id": "NSA-099",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-basic-llm-chain.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Ollama Chat Model",
        "ollama-4365d3.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "OpenAI chat memory",
    "description": "Extend an OpenAI assistant conversation with a memory component.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "Aggregate",
      "Memory manager",
      "Map fields"
    ],
    "tools": [
      "Open ai assistant",
      "Tool calculator",
      "Memory manager",
      "Aggregate",
      "Map fields",
      "Limit",
      "Chat",
      "Memory buffer window"
    ],
    "nodes": 9,
    "slug": "chat-with-openai-assistant-by-adding-a-memory-b0581e",
    "original": "Chat with OpenAI Assistant (by adding a memory)",
    "id": "NSA-100",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-aggregate.svg",
      "node-chat-memory-manager.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Assistant",
        "fa-robot.svg"
      ],
      [
        "Calculator",
        "node-calculator.svg"
      ],
      [
        "Chat Memory Manager",
        "node-chat-memory-manager.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ]
    ]
  },
  {
    "title": "Telegram GPT starter",
    "description": "Send Telegram messages to an OpenAI model and return its replies to chat.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "AI agent",
      "Telegram"
    ],
    "tools": [
      "Telegram trigger",
      "OpenAI",
      "AI agent",
      "Telegram"
    ],
    "nodes": 4,
    "slug": "chat-with-openais-gpt-via-a-simple-telegram-bot-c3690d",
    "original": "Chat with OpenAI’s GPT via a simple Telegram Bot",
    "id": "NSA-101",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-ai-agent.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ]
    ]
  },
  {
    "title": "PDF chat with source references",
    "description": "Retrieve passages from PDF documents and include references in the answer.",
    "category": "Documents",
    "steps": [
      "Chat",
      "Vector store pinecone",
      "Code",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "Embeddings open ai",
      "Document default data loader",
      "Map fields",
      "Code",
      "Google Drive",
      "Chat",
      "OpenAI",
      "Structured output",
      "AI chain",
      "Vector store pinecone",
      "Text splitter recursive character text splitter"
    ],
    "nodes": 18,
    "slug": "chat-with-pdf-docs-using-ai-quoting-sources-caf17d",
    "original": "Chat with PDF docs using AI (quoting sources)",
    "id": "NSA-102",
    "stepIcons": [
      "node-chat-trigger.svg",
      "pinecone-411e41.svg",
      "node-code.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ]
    ]
  },
  {
    "title": "PostgreSQL question answering",
    "description": "Translate questions into queries against a configured PostgreSQL database.",
    "category": "Databases",
    "steps": [
      "Chat",
      "AI agent"
    ],
    "tools": [
      "Chat",
      "AI agent",
      "OpenAI",
      "Postgres tool",
      "Memory buffer window"
    ],
    "nodes": 7,
    "slug": "chat-with-postgresql-database-565351",
    "original": "Chat with PostgreSQL Database",
    "id": "NSA-103",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Postgres",
        "postgres-f533f1.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ]
    ]
  },
  {
    "title": "Telegram event schedule",
    "description": "Look up event information from Google Sheets within a Telegram conversation.",
    "category": "Drive & Sheets",
    "steps": [
      "Telegram trigger",
      "Google Sheets",
      "AI agent",
      "Finish"
    ],
    "tools": [
      "Telegram",
      "Map fields",
      "Google Sheets",
      "Code",
      "AI agent",
      "Telegram trigger",
      "Chat",
      "Switch",
      "Finish",
      "Lm chat open router",
      "Memory buffer window"
    ],
    "nodes": 15,
    "slug": "chat-with-your-event-schedule-from-google-sheets-in-telegram-76dd97",
    "original": "Chat with your event schedule from Google Sheets in Telegram",
    "id": "NSA-104",
    "stepIcons": [
      "telegram-20080e.svg",
      "googlesheets-292b17.svg",
      "node-ai-agent.svg",
      "node-no-operation.svg"
    ],
    "nodeTypes": [
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ]
    ]
  },
  {
    "title": "GitLab merge request review",
    "description": "Pass proposed code changes to ChatGPT to prepare review feedback for a merge request.",
    "category": "Integrations",
    "steps": [
      "Webhook",
      "HTTP request",
      "Code",
      "HTTP request"
    ],
    "tools": [
      "Webhook",
      "Code",
      "Split items",
      "OpenAI",
      "HTTP request",
      "Condition",
      "AI chain"
    ],
    "nodes": 10,
    "slug": "chatgpt-automatic-code-review-in-gitlab-mr-05851f",
    "original": "ChatGPT Automatic Code Review in Gitlab MR",
    "id": "NSA-105",
    "stepIcons": [
      "node-webhook.svg",
      "node-http-request.svg",
      "node-code.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Lemlist reply classification",
    "description": "Classify replies to outreach emails and use the classification to guide follow-up.",
    "category": "Email",
    "steps": [
      "Lemlist trigger",
      "Markdown",
      "Switch",
      "Slack"
    ],
    "tools": [
      "Markdown",
      "Lemlist trigger",
      "OpenAI",
      "Structured output",
      "Slack",
      "Lemlist",
      "HTTP request",
      "AI chain",
      "Merge",
      "Switch"
    ],
    "nodes": 10,
    "slug": "classify-lemlist-replies-using-openai-and-automate-reply-handling-406d99",
    "original": "Classify lemlist replies using OpenAI and automate reply handling",
    "id": "NSA-106",
    "stepIcons": [
      "lemlist-4b1cf0.svg",
      "node-markdown.svg",
      "node-switch.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Lemlist Trigger",
        "lemlist-4b1cf0.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Lemlist",
        "lemlist-4b1cf0.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Linear bug triage",
    "description": "Classify new bug reports and assign them to the appropriate team in Linear.",
    "category": "Integrations",
    "steps": [
      "Linear trigger",
      "Filter",
      "Condition",
      "Linear"
    ],
    "tools": [
      "Linear trigger",
      "Filter",
      "Linear",
      "HTTP request",
      "Map fields",
      "Condition",
      "Slack",
      "Merge",
      "OpenAI"
    ],
    "nodes": 10,
    "slug": "classify-new-bugs-in-linear-with-openai-s-gpt-4-and-move-them-to-the-right-53c807",
    "original": "Classify new bugs in Linear with OpenAI's GPT-4 and move them to the right team",
    "id": "NSA-107",
    "stepIcons": [
      "linear-5f4b39.svg",
      "node-filter.svg",
      "node-if.svg",
      "linear-5f4b39.svg"
    ],
    "nodeTypes": [
      [
        "Linear Trigger",
        "linear-5f4b39.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Linear",
        "linear-5f4b39.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "WhatsApp knowledge assistant",
    "description": "Retrieve business information to ground OpenAI responses to WhatsApp customers.",
    "category": "WhatsApp",
    "steps": [
      "Manual start",
      "HTTP request",
      "Google Drive",
      "Vector store qdrant"
    ],
    "tools": [
      "Respond",
      "AI agent",
      "OpenAI",
      "Manual start",
      "Vector store qdrant",
      "HTTP request",
      "Google Drive",
      "Embeddings open ai",
      "Document default data loader",
      "Text splitter token splitter",
      "Webhook",
      "Condition",
      "Whats app",
      "Memory buffer window"
    ],
    "nodes": 18,
    "slug": "complete-business-whatsapp-ai-powered-rag-chatbot-using-openai-91a551",
    "original": "Complete business WhatsApp AI-Powered RAG Chatbot using OpenAI",
    "id": "NSA-108",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "googledrive-f12f3a.svg",
      "qdrant-0b6590.svg"
    ],
    "nodeTypes": [
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "WhatsApp Business Cloud",
        "whatsapp-c0ae11.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ]
    ]
  },
  {
    "title": "Gmail reply drafts",
    "description": "Generate a suggested response with OpenAI and save it to Gmail for review.",
    "category": "Email",
    "steps": [
      "Schedule",
      "Gmail",
      "Map fields",
      "Gmail"
    ],
    "tools": [
      "Code",
      "HTTP request",
      "Gmail",
      "Schedule",
      "Map fields",
      "Markdown",
      "OpenAI",
      "Batch items",
      "Limit"
    ],
    "nodes": 13,
    "slug": "compose-reply-draft-in-gmail-with-openai-assistant-955745",
    "original": "Compose reply draft in Gmail with OpenAI Assistant",
    "id": "NSA-109",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "gmail-08c365.svg",
      "fa-pen.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ]
    ]
  },
  {
    "title": "DALL·E image creation endpoint",
    "description": "Expose an image generation workflow through an API that calls OpenAI.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "OpenAI",
      "Respond"
    ],
    "tools": [
      "Webhook",
      "Respond",
      "OpenAI"
    ],
    "nodes": 3,
    "slug": "configure-your-own-image-creation-api-using-openai-dalle-3-957805",
    "original": "Configure your own Image Creation API Using OpenAI DALLE-3",
    "id": "NSA-110",
    "stepIcons": [
      "node-webhook.svg",
      "openai-96e911.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Conversational form interviews",
    "description": "Use n8n Forms and AI agents to collect interview answers through a guided exchange.",
    "category": "Forms & surveys",
    "steps": [
      "Form",
      "Map fields",
      "Memory manager",
      "Google Sheets"
    ],
    "tools": [
      "Condition",
      "Map fields",
      "Memory manager",
      "Form",
      "Crypto",
      "Redis",
      "Respond",
      "Memory buffer window",
      "Webhook",
      "Html",
      "AI agent",
      "Lm chat groq",
      "Google Sheets",
      "Split items"
    ],
    "nodes": 30,
    "slug": "conversational-interviews-with-ai-agents-and-n8n-forms-e20197",
    "original": "Conversational Interviews with AI Agents and n8n Forms",
    "id": "NSA-111",
    "stepIcons": [
      "node-form-trigger.svg",
      "fa-pen.svg",
      "node-chat-memory-manager.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "If",
        "node-if.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Chat Memory Manager",
        "node-chat-memory-manager.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "n8n Form",
        "node-form-trigger.svg"
      ],
      [
        "Crypto",
        "fa-key.svg"
      ],
      [
        "Redis",
        "redis-ea537a.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Groq Chat Model",
        "groq-5e98cc.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ]
    ]
  },
  {
    "title": "OpenAI text to speech",
    "description": "Convert written text into an audio response using OpenAI speech generation.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Map fields",
      "OpenAI"
    ],
    "tools": [
      "Manual start",
      "Map fields",
      "HTTP request"
    ],
    "nodes": 3,
    "slug": "convert-text-to-speech-with-openai-6fcf5c",
    "original": "Convert text to speech with OpenAI",
    "id": "NSA-112",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "openai-96e911.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Web page to Markdown",
    "description": "Convert HTML content into Markdown and collect the links found on the page.",
    "category": "Documents",
    "steps": [
      "Manual start",
      "Split items",
      "HTTP request",
      "Wait"
    ],
    "tools": [
      "Manual start",
      "Wait",
      "Finish",
      "Map fields",
      "Limit",
      "Batch items",
      "Split items",
      "HTTP request"
    ],
    "nodes": 10,
    "slug": "convert-url-html-to-markdown-format-and-get-page-links-fc0435",
    "original": "Convert URL HTML to Markdown Format and Get Page Links",
    "id": "NSA-113",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-split-out.svg",
      "node-http-request.svg",
      "node-wait.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "Branded website chat",
    "description": "Configure an AI chat interface with the identity and context of a business.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Switch",
      "Code",
      "Map fields"
    ],
    "tools": [
      "Memory buffer window",
      "Respond",
      "OpenAI",
      "Tool http request",
      "Sub-workflow",
      "Map fields",
      "Code",
      "HTTP request",
      "Tool workflow",
      "Chat",
      "Switch",
      "Outlook",
      "AI agent",
      "Condition"
    ],
    "nodes": 17,
    "slug": "create-a-branded-ai-powered-website-chatbot-21879a",
    "original": "Create a Branded AI-Powered Website Chatbot",
    "id": "NSA-114",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-switch.svg",
      "node-code.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Microsoft Outlook",
        "outlook-0dd583.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "Dynamic profile banner",
    "description": "Generate a changing profile banner for a Twitter account.",
    "category": "Social media",
    "steps": [
      "Manual start",
      "HTTP request",
      "Function",
      "X (Formerly Twitter)"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Item lists",
      "Function",
      "Merge",
      "Edit image"
    ],
    "nodes": 12,
    "slug": "create-dynamic-twitter-profile-banner-57733e",
    "original": "Create dynamic Twitter profile banner",
    "id": "NSA-115",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "fa-code.svg",
      "x-51f39b.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "X (Formerly Twitter)",
        "x-51f39b.svg"
      ],
      [
        "Item Lists",
        "itemlists-8d17a3.svg"
      ],
      [
        "Function",
        "fa-code.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ]
    ]
  },
  {
    "title": "Fastmail response drafting",
    "description": "Prepare email responses using Fastmail messages and OpenAI.",
    "category": "Email",
    "steps": [
      "HTTP request",
      "Split items",
      "Map fields",
      "HTTP request"
    ],
    "tools": [
      "HTTP request",
      "Split items",
      "Email read imap",
      "Map fields",
      "OpenAI",
      "Filter"
    ],
    "nodes": 9,
    "slug": "create-e-mail-responses-with-fastmail-and-openai-f86ad2",
    "original": "create e-mail responses with fastmail and OpenAI",
    "id": "NSA-116",
    "stepIcons": [
      "node-http-request.svg",
      "node-split-out.svg",
      "fa-pen.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Email Trigger (IMAP)",
        "fa-inbox.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ]
    ]
  },
  {
    "title": "Humantic AI profile management",
    "description": "Create, retrieve and update profiles through Humantic AI.",
    "category": "Integrations",
    "steps": [
      "Manual start",
      "Humantic ai",
      "HTTP request",
      "Humantic ai"
    ],
    "tools": [
      "Manual start",
      "Humantic ai",
      "HTTP request"
    ],
    "nodes": 5,
    "slug": "create-update-and-get-a-profile-in-humantic-ai-2caf32",
    "original": "Create, update, and get a profile in Humantic AI",
    "id": "NSA-117",
    "stepIcons": [
      "node-manual-trigger.svg",
      "humanticai-410b59.svg",
      "node-http-request.svg",
      "humanticai-410b59.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Humantic AI",
        "humanticai-410b59.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "Gemini Slack assistant",
    "description": "Connect incoming Slack messages to Google Gemini and return answers to the channel.",
    "category": "Slack",
    "steps": [
      "Webhook",
      "AI agent",
      "Slack"
    ],
    "tools": [
      "Gemini",
      "Memory buffer window",
      "Slack",
      "Webhook",
      "AI agent"
    ],
    "nodes": 5,
    "slug": "creating-an-ai-slack-bot-with-google-gemini-4dd378",
    "original": "Creating an AI Slack Bot with Google Gemini",
    "id": "NSA-118",
    "stepIcons": [
      "node-webhook.svg",
      "node-ai-agent.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Crop anomaly detection",
    "description": "Use vector representations of crop data to identify unusual observations.",
    "category": "Research & analytics",
    "steps": [
      "Sub-workflow",
      "HTTP request",
      "Map fields",
      "Code"
    ],
    "tools": [
      "HTTP request",
      "Code",
      "Map fields",
      "Sub-workflow"
    ],
    "nodes": 9,
    "slug": "crop-anomaly-detection-with-a-vector-database-43289d",
    "original": "Vector database anomaly detection",
    "id": "NSA-119",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-http-request.svg",
      "fa-pen.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ]
    ]
  },
  {
    "title": "Custom JavaScript agent",
    "description": "Implement a LangChain agent in JavaScript and connect it to an n8n workflow.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Map fields",
      "Code"
    ],
    "tools": [
      "OpenAI",
      "Manual start",
      "Map fields",
      "Code",
      "AI agent"
    ],
    "nodes": 8,
    "slug": "custom-langchain-agent-written-in-javascript-562126",
    "original": "Custom LangChain agent written in JavaScript",
    "id": "NSA-120",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Customer insight extraction",
    "description": "Use Python and Qdrant to process customer information and extract structured findings.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Html",
      "Split items",
      "Run workflow"
    ],
    "tools": [
      "Manual start",
      "Map fields",
      "Html",
      "Split items",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Embeddings open ai",
      "HTTP request",
      "OpenAI",
      "Filter",
      "Google Sheets",
      "Run workflow",
      "Sub-workflow",
      "Vector store qdrant",
      "Code",
      "Extract fields"
    ],
    "nodes": 24,
    "slug": "customer-insights-with-qdrant-python-and-information-extractor-d1cad0",
    "original": "Customer Insights with Qdrant, Python and Information Extractor",
    "id": "NSA-121",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-html.svg",
      "node-split-out.svg",
      "node-execute-sub-workflow.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ]
    ]
  },
  {
    "title": "CV parsing with vision",
    "description": "Read CVs in PDF format using a multimodal model and extract structured information.",
    "category": "Documents",
    "steps": [
      "Manual start",
      "HTTP request",
      "Edit image",
      "Condition"
    ],
    "tools": [
      "Manual start",
      "Structured output",
      "Condition",
      "Google Drive",
      "HTTP request",
      "Edit image",
      "Gemini",
      "AI chain"
    ],
    "nodes": 8,
    "slug": "cv-resume-pdf-parsing-with-multimodal-vision-ai-37f694",
    "original": "CV Resume PDF Parsing with Multimodal Vision AI",
    "id": "NSA-122",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "node-edit-image.svg",
      "node-if.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "CV screening for review",
    "description": "Process candidate documents with OpenAI to support a recruiter’s screening decision.",
    "category": "People & hiring",
    "steps": [
      "Manual start",
      "HTTP request",
      "Extract from file",
      "Map fields"
    ],
    "tools": [
      "Extract from file",
      "HTTP request",
      "Manual start",
      "Map fields"
    ],
    "nodes": 6,
    "slug": "cv-screening-with-openai-a29d35",
    "original": "CV Screening with OpenAI",
    "id": "NSA-123",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "node-extract-from-file.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Daily podcast digest",
    "description": "Collect podcast material and prepare a daily summary of the content.",
    "category": "AI assistants",
    "steps": [
      "Schedule",
      "HTTP request",
      "OpenAI",
      "Gmail"
    ],
    "tools": [
      "Gmail",
      "HTTP request",
      "Map fields",
      "Split items",
      "Code",
      "Html",
      "OpenAI",
      "Schedule",
      "Wait",
      "Condition"
    ],
    "nodes": 16,
    "slug": "daily-podcast-summary-53ff4c",
    "original": "Daily Podcast Summary",
    "id": "NSA-124",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-http-request.svg",
      "openai-96e911.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "Grant eligibility research",
    "description": "Collect grant listings, remove duplicates and review eligibility with an AI workflow.",
    "category": "Research & analytics",
    "steps": [
      "Schedule",
      "Split items",
      "Extract fields",
      "Airtable"
    ],
    "tools": [
      "Split items",
      "HTTP request",
      "OpenAI",
      "Extract fields",
      "Merge",
      "Airtable",
      "Remove duplicates",
      "Html",
      "Schedule",
      "Gmail"
    ],
    "nodes": 16,
    "slug": "deduplicate-scraping-ai-grants-for-eligibility-using-ai-f650cb",
    "original": "Deduplicate Scraping AI Grants for Eligibility using AI",
    "id": "NSA-125",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-split-out.svg",
      "node-information-extractor.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Remove Duplicates",
        "node-remove-duplicates.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ]
    ]
  },
  {
    "title": "DeepSeek Telegram memory",
    "description": "Connect a Telegram assistant to DeepSeek and retain context across conversations.",
    "category": "Telegram",
    "steps": [
      "Webhook",
      "Condition",
      "Merge",
      "Telegram"
    ],
    "tools": [
      "Condition",
      "Telegram",
      "Webhook",
      "Map fields",
      "Switch",
      "AI agent",
      "Merge",
      "Memory buffer window",
      "Chat",
      "Google docs tool",
      "Google docs",
      "OpenAI"
    ],
    "nodes": 15,
    "slug": "deepseek-ai-agent-telegram-long-term-memory-b18fe9",
    "original": "DeepSeek AI Agent + Telegram + LONG TERM Memory 🧠",
    "id": "NSA-126",
    "stepIcons": [
      "node-webhook.svg",
      "node-if.svg",
      "node-merge.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "If",
        "node-if.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Google Docs",
        "googledocs-a96e00.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "DeepSeek model comparison",
    "description": "Try DeepSeek V3 chat and R1 reasoning in an n8n workflow.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "AI chain"
    ],
    "tools": [
      "Chat",
      "AI agent",
      "OpenAI",
      "Memory buffer window",
      "AI chain",
      "Lm chat ollama",
      "HTTP request"
    ],
    "nodes": 8,
    "slug": "deepseek-v3-chat-r1-reasoning-quick-start-7dc9bb",
    "original": "DeepSeek V3 Chat & R1 Reasoning Quick Start",
    "id": "NSA-127",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-basic-llm-chain.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Ollama Chat Model",
        "ollama-4365d3.svg"
      ],
      [
        "DeepSeek Chat Model",
        "deepseek-6810a7.svg"
      ]
    ]
  },
  {
    "title": "Ollama factuality checks",
    "description": "Use the bespoke-minicheck model to check generated statements against supplied context.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Merge",
      "Filter",
      "AI chain"
    ],
    "tools": [
      "Code",
      "Split items",
      "AI chain",
      "Lm chat ollama",
      "Manual start",
      "Map fields",
      "Merge",
      "Filter",
      "Sub-workflow",
      "Aggregate",
      "Lm ollama"
    ],
    "nodes": 13,
    "slug": "detect-hallucinations-using-specialised-ollama-model-bespoke-minicheck-f10b27",
    "original": "Detect hallucinations using specialised Ollama model bespoke-minicheck",
    "id": "NSA-128",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-merge.svg",
      "node-filter.svg",
      "node-basic-llm-chain.svg"
    ],
    "nodeTypes": [
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Ollama Chat Model",
        "ollama-4365d3.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Ollama Model",
        "ollama-4365d3.svg"
      ]
    ]
  },
  {
    "title": "Telegram language moderation",
    "description": "Check incoming Telegram messages for toxic language to support moderation.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Google perspective",
      "Condition",
      "Telegram"
    ],
    "tools": [
      "Telegram trigger",
      "Google perspective",
      "Condition",
      "Telegram",
      "Finish"
    ],
    "nodes": 5,
    "slug": "detect-toxic-language-in-telegram-messages-1046bf",
    "original": "Detect toxic language in Telegram messages",
    "id": "NSA-129",
    "stepIcons": [
      "telegram-20080e.svg",
      "googleperspective-c24272.svg",
      "node-if.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Google Perspective",
        "googleperspective-c24272.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ]
    ]
  },
  {
    "title": "Discord chat assistant",
    "description": "Connect a Discord bot to an AI response workflow.",
    "category": "Discord",
    "steps": [
      "Manual start",
      "OpenAI",
      "Switch",
      "Discord"
    ],
    "tools": [
      "Manual start",
      "Webhook",
      "Finish",
      "OpenAI",
      "Switch",
      "Map fields",
      "Discord"
    ],
    "nodes": 9,
    "slug": "discord-ai-powered-bot-932c6e",
    "original": "Discord AI-powered bot",
    "id": "NSA-130",
    "stepIcons": [
      "node-manual-trigger.svg",
      "openai-96e911.svg",
      "node-switch.svg",
      "discord-706e46.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Discord",
        "discord-706e46.svg"
      ]
    ]
  },
  {
    "title": "Webpage generation from a brief",
    "description": "Turn a user request into structured model output and use it to generate a web page.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "OpenAI",
      "Html",
      "Respond"
    ],
    "tools": [
      "Respond",
      "HTTP request",
      "OpenAI",
      "Html",
      "Webhook"
    ],
    "nodes": 5,
    "slug": "dynamically-generate-a-webpage-from-user-request-using-openai-structured-o-e4f82a",
    "original": "Dynamically generate a webpage from user request using OpenAI Structured Output",
    "id": "NSA-131",
    "stepIcons": [
      "node-webhook.svg",
      "openai-96e911.svg",
      "node-html.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ]
    ]
  },
  {
    "title": "Gemini image captioning",
    "description": "Generate descriptive captions for images using Gemini 1.5 Pro.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "HTTP request",
      "Merge",
      "Edit image"
    ],
    "tools": [
      "Manual start",
      "Gemini",
      "Structured output",
      "Edit image",
      "Code",
      "Merge",
      "HTTP request",
      "AI chain"
    ],
    "nodes": 11,
    "slug": "easy-image-captioning-with-gemini-1-5-pro-7924e9",
    "original": "Easy Image Captioning with Gemini 1.5 Pro",
    "id": "NSA-132",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "node-merge.svg",
      "node-edit-image.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Email review and summarisation",
    "description": "Use retrieval and summarisation to support the review of incoming email.",
    "category": "Email",
    "steps": [
      "Manual start",
      "HTTP request",
      "Google Drive",
      "Vector store qdrant"
    ],
    "tools": [
      "Email read imap",
      "Markdown",
      "Email send",
      "Vector store qdrant",
      "Embeddings open ai",
      "Chain summarization",
      "AI agent",
      "OpenAI",
      "Gmail",
      "Text classifier",
      "Map fields",
      "Manual start",
      "HTTP request",
      "Google Drive",
      "Document default data loader",
      "Text splitter token splitter",
      "Lm chat deep seek"
    ],
    "nodes": 22,
    "slug": "effortless-email-management-with-ai-powered-summarization-review-1e6fc7",
    "original": "Effortless Email Management with AI-Powered Summarization & Review",
    "id": "NSA-133",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "googledrive-f12f3a.svg",
      "qdrant-0b6590.svg"
    ],
    "nodeTypes": [
      [
        "Email Trigger (IMAP)",
        "fa-inbox.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "DeepSeek Chat Model",
        "deepseek-6810a7.svg"
      ]
    ]
  },
  {
    "title": "Email subscription management",
    "description": "Collect subscriber information through n8n Forms and maintain subscription records in Airtable.",
    "category": "Forms & surveys",
    "steps": [
      "Sub-workflow",
      "AI agent",
      "Map fields",
      "Airtable"
    ],
    "tools": [
      "Schedule",
      "Airtable",
      "Gmail",
      "Run workflow",
      "Map fields",
      "Sub-workflow",
      "Form",
      "Filter",
      "Code",
      "Execution data",
      "Memory buffer window",
      "Tool wikipedia",
      "AI agent",
      "Lm chat groq",
      "OpenAI",
      "Edit image"
    ],
    "nodes": 24,
    "slug": "email-subscription-service-with-n8n-forms-airtable-and-ai-b141e3",
    "original": "Email Subscription Service with n8n Forms, Airtable and AI",
    "id": "NSA-134",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-ai-agent.svg",
      "fa-pen.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Execution Data",
        "node-execution-data.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Groq Chat Model",
        "groq-5e98cc.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ]
    ]
  },
  {
    "title": "Inbox summary digest",
    "description": "Read messages from Gmail on a schedule and send back an AI-generated digest.",
    "category": "Email",
    "steps": [
      "Schedule",
      "Gmail",
      "OpenAI",
      "Gmail"
    ],
    "tools": [
      "Schedule",
      "Gmail",
      "Aggregate",
      "OpenAI"
    ],
    "nodes": 5,
    "slug": "email-summary-agent-5abb84",
    "original": "Email Summary Agent",
    "id": "NSA-135",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "gmail-08c365.svg",
      "openai-96e911.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Buffered customer chat",
    "description": "Buffer bursts of Twilio messages in Redis before preparing a response.",
    "category": "Integrations",
    "steps": [
      "Twilio trigger",
      "Redis",
      "Map fields",
      "Twilio"
    ],
    "tools": [
      "OpenAI",
      "Finish",
      "Redis",
      "Condition",
      "Memory buffer window",
      "Twilio trigger",
      "Twilio",
      "Wait",
      "Memory manager",
      "Map fields",
      "AI agent"
    ],
    "nodes": 13,
    "slug": "enhance-customer-chat-by-buffering-messages-with-twilio-and-redis-69a830",
    "original": "Enhance Customer Chat by Buffering Messages with Twilio and Redis",
    "id": "NSA-136",
    "stepIcons": [
      "twilio-2a6202.svg",
      "redis-ea537a.svg",
      "fa-pen.svg",
      "twilio-2a6202.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Redis",
        "redis-ea537a.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Twilio Trigger",
        "twilio-2a6202.svg"
      ],
      [
        "Twilio",
        "twilio-2a6202.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Chat Memory Manager",
        "node-chat-memory-manager.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "FAQ content enrichment",
    "description": "Generate FAQ content for website pages and prepare updates in Strapi.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Split items",
      "Map fields",
      "Strapi"
    ],
    "tools": [
      "Manual start",
      "OpenAI",
      "Map fields",
      "Batch items",
      "Split items",
      "Aggregate",
      "Google Drive",
      "Google Sheets",
      "Sub-workflow",
      "Run workflow",
      "Condition",
      "Switch",
      "Strapi",
      "Wordpress",
      "Webflow",
      "HTTP request",
      "AI chain"
    ],
    "nodes": 29,
    "slug": "enrich-faq-sections-on-your-website-pages-at-scale-with-ai-e0b3ab",
    "original": "Enrich FAQ sections on your website pages at scale with AI",
    "id": "NSA-137",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-split-out.svg",
      "fa-pen.svg",
      "strapi-185339.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Strapi",
        "strapi-185339.svg"
      ],
      [
        "Wordpress",
        "wordpress-58b5b7.svg"
      ],
      [
        "Webflow",
        "webflow-150c91.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Pipedrive organisation enrichment",
    "description": "Enrich a Pipedrive organisation record with OpenAI and notify the team in Slack.",
    "category": "Slack",
    "steps": [
      "Pipedrive trigger",
      "OpenAI",
      "Markdown",
      "Slack"
    ],
    "tools": [
      "Pipedrive trigger",
      "Pipedrive",
      "Code",
      "HTTP request",
      "Markdown",
      "Slack",
      "OpenAI"
    ],
    "nodes": 7,
    "slug": "enrich-pipedrive-s-organization-data-with-openai-gpt-4o-notify-it-in-slack-f7b968",
    "original": "Enrich Pipedrive's Organization Data with OpenAI GPT-4o & Notify it in Slack",
    "id": "NSA-138",
    "stepIcons": [
      "pipedrive-36cd23.svg",
      "openai-96e911.svg",
      "node-markdown.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Pipedrive Trigger",
        "pipedrive-36cd23.svg"
      ],
      [
        "Pipedrive",
        "pipedrive-36cd23.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Property inventory enrichment",
    "description": "Use image recognition to add information to a property inventory survey.",
    "category": "Research & analytics",
    "steps": [
      "Sub-workflow",
      "Switch",
      "HTTP request",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "OpenAI",
      "Airtable",
      "Sub-workflow",
      "Map fields",
      "HTTP request",
      "Tool workflow",
      "Condition",
      "Structured output",
      "AI agent",
      "Switch"
    ],
    "nodes": 19,
    "slug": "enrich-property-inventory-survey-with-image-recognition-and-ai-agent-34281e",
    "original": "Enrich Property Inventory Survey with Image Recognition and AI Agent",
    "id": "NSA-139",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-switch.svg",
      "node-http-request.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Text processing pipeline",
    "description": "Move text through an extraction and transformation pipeline with database and Slack integrations.",
    "category": "Documents",
    "steps": [
      "Cron",
      "Mongo db",
      "PostgreSQL",
      "Slack"
    ],
    "tools": [
      "Twitter",
      "PostgreSQL",
      "Mongo db",
      "Slack",
      "Condition",
      "Finish",
      "Google cloud natural language",
      "Map fields",
      "Cron"
    ],
    "nodes": 9,
    "slug": "etl-pipeline-for-text-processing-f545cd",
    "original": "ETL pipeline for text processing",
    "id": "NSA-140",
    "stepIcons": [
      "fa-clock.svg",
      "mongodb-380da6.svg",
      "postgres-f533f1.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "X (Formerly Twitter)",
        "x-51f39b.svg"
      ],
      [
        "Postgres",
        "postgres-f533f1.svg"
      ],
      [
        "MongoDB",
        "mongodb-380da6.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Google Cloud Natural Language",
        "googlecloudnaturallanguage-8de54d.png"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Cron",
        "fa-clock.svg"
      ]
    ]
  },
  {
    "title": "PDF analysis with Claude and Gemini",
    "description": "Read PDF content and process it using the configured Claude and Gemini services.",
    "category": "Documents",
    "steps": [
      "Manual start",
      "Map fields",
      "Extract from file",
      "Anthropic Chat Model"
    ],
    "tools": [
      "Manual start",
      "Extract from file",
      "Google Drive",
      "HTTP request",
      "Map fields"
    ],
    "nodes": 6,
    "slug": "extract-and-process-information-directly-from-pdf-using-claude-and-gemini-80ac5e",
    "original": "Extract and process information directly from PDF using Claude and Gemini",
    "id": "NSA-141",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-extract-from-file.svg",
      "anthropic-d1c7c3.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Anthropic Chat Model",
        "anthropic-d1c7c3.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "CV to formatted PDF",
    "description": "Extract information from a CV and generate a formatted PDF using Gotenberg.",
    "category": "Documents",
    "steps": [
      "Telegram trigger",
      "AI chain",
      "Map fields",
      "Telegram"
    ],
    "tools": [
      "OpenAI",
      "Code",
      "Output parser autofixing",
      "Structured output",
      "Telegram trigger",
      "Condition",
      "Finish",
      "Telegram",
      "Extract from file",
      "Map fields",
      "Merge",
      "Convert to file",
      "HTTP request",
      "AI chain"
    ],
    "nodes": 33,
    "slug": "extract-data-from-resume-and-create-pdf-with-gotenberg-d1fa6b",
    "original": "Extract data from resume and create PDF with Gotenberg",
    "id": "NSA-142",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-basic-llm-chain.svg",
      "fa-pen.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Logo sheet extraction",
    "description": "Accept a logo sheet through a form and organise the extracted information in Sheets and Airtable.",
    "category": "Drive & Sheets",
    "steps": [
      "Form",
      "Split items",
      "Merge",
      "Airtable"
    ],
    "tools": [
      "Form",
      "AI agent",
      "Map fields",
      "Structured output",
      "Airtable",
      "Merge",
      "Batch items",
      "Code",
      "Split items",
      "Crypto",
      "OpenAI",
      "Finish",
      "Html"
    ],
    "nodes": 33,
    "slug": "extract-information-from-a-logo-sheet-using-forms-ai-google-sheet-and-airt-c04ad9",
    "original": "Extract Information from a Logo Sheet using forms, AI, Google Sheet and Airtable",
    "id": "NSA-143",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-split-out.svg",
      "node-merge.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Crypto",
        "fa-key.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ]
    ]
  },
  {
    "title": "YouTube comment insights",
    "description": "Explore comments on a YouTube video by asking questions through an agent.",
    "category": "Research & analytics",
    "steps": [
      "Sub-workflow",
      "Switch",
      "HTTP request",
      "Map fields"
    ],
    "tools": [
      "OpenAI",
      "Tool workflow",
      "Memory postgres chat",
      "AI agent",
      "Chat",
      "HTTP request",
      "Sub-workflow",
      "Map fields",
      "Switch"
    ],
    "nodes": 22,
    "slug": "extract-insights-analyse-youtube-comments-via-ai-agent-chat-21e57a",
    "original": "Extract insights & analyse YouTube comments via AI Agent chat",
    "id": "NSA-144",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-switch.svg",
      "node-http-request.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Postgres Chat Memory",
        "postgres-f533f1.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Number plate extraction",
    "description": "Read a vehicle number plate from an image uploaded through an n8n form.",
    "category": "Documents",
    "steps": [
      "Form",
      "Map fields",
      "AI chain",
      "Form"
    ],
    "tools": [
      "AI chain",
      "Form",
      "Lm chat open router",
      "Map fields"
    ],
    "nodes": 5,
    "slug": "extract-license-plate-number-from-image-uploaded-via-an-n8n-form-e9275d",
    "original": "Extract license plate number from image uploaded via an n8n form",
    "id": "NSA-145",
    "stepIcons": [
      "node-form-trigger.svg",
      "fa-pen.svg",
      "node-basic-llm-chain.svg",
      "node-form-trigger.svg"
    ],
    "nodeTypes": [
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "n8n Form",
        "node-form-trigger.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ]
    ]
  },
  {
    "title": "Local personal data extraction",
    "description": "Extract structured personal information using a self-hosted Mistral NeMo model.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "AI chain",
      "Map fields"
    ],
    "tools": [
      "Chat",
      "Lm chat ollama",
      "Output parser autofixing",
      "Structured output",
      "AI chain",
      "Finish",
      "Map fields"
    ],
    "nodes": 7,
    "slug": "extract-personal-data-with-self-hosted-llm-mistral-nemo-af35a2",
    "original": "Extract personal data with self-hosted LLM Mistral NeMo",
    "id": "NSA-146",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-basic-llm-chain.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Ollama Chat Model",
        "ollama-4365d3.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Gmail spending history",
    "description": "Extract spending information from email and organise the results in Google Sheets.",
    "category": "Email",
    "steps": [
      "Gmail trigger",
      "Map fields",
      "Merge",
      "Google Sheets"
    ],
    "tools": [
      "Gmail trigger",
      "Extract from file",
      "Html",
      "Split items",
      "Structured output",
      "Gemini",
      "Google Sheets",
      "Map fields",
      "Switch",
      "Lm chat groq",
      "AI chain",
      "Merge"
    ],
    "nodes": 21,
    "slug": "extract-spending-history-from-gmail-to-google-sheet-d4ff23",
    "original": "Extract spending history from Gmail to Google Sheet",
    "id": "NSA-147",
    "stepIcons": [
      "gmail-08c365.svg",
      "fa-pen.svg",
      "node-merge.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Groq Chat Model",
        "groq-5e98cc.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ]
    ]
  },
  {
    "title": "Document text to CSV",
    "description": "Read text from PDFs or images with Vertex AI and convert the extracted information to CSV.",
    "category": "Documents",
    "steps": [
      "Google drive trigger",
      "Google Drive",
      "OpenRouter Chat Model",
      "Google Drive"
    ],
    "tools": [
      "Gemini",
      "Google drive trigger",
      "Switch",
      "Google Drive",
      "Extract from file",
      "HTTP request",
      "Convert to file",
      "AI chain"
    ],
    "nodes": 12,
    "slug": "extract-text-from-pdf-and-image-using-vertex-ai-gemini-into-csv-aeb24b",
    "original": "Extract text from PDF and image using Vertex AI (Gemini) into CSV",
    "id": "NSA-148",
    "stepIcons": [
      "googledrive-f12f3a.svg",
      "googledrive-f12f3a.svg",
      "openrouter-13afd0.svg",
      "googledrive-f12f3a.svg"
    ],
    "nodeTypes": [
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Google Drive Trigger",
        "googledrive-f12f3a.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "GitHub prompt retrieval",
    "description": "Fetch prompt content from GitHub and populate it with n8n expression values.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Extract from file",
      "Code",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "Github",
      "Extract from file",
      "Map fields",
      "Code",
      "Condition",
      "Stop and error",
      "AI agent",
      "Lm chat ollama"
    ],
    "nodes": 13,
    "slug": "fetch-dynamic-prompts-from-github-and-auto-populate-n8n-expressions-in-pro-44f2bc",
    "original": "Fetch Dynamic Prompts from GitHub and Auto-Populate n8n Expressions in Prompt",
    "id": "NSA-149",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-extract-from-file.svg",
      "node-code.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "GitHub",
        "github-245f12.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Stop and Error",
        "node-stop-and-error.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Ollama Chat Model",
        "ollama-4365d3.svg"
      ]
    ]
  },
  {
    "title": "FLUX image generator",
    "description": "Accept an image brief and use FLUX to produce a generated image.",
    "category": "AI assistants",
    "steps": [
      "Form",
      "Map fields",
      "HTTP request",
      "Respond"
    ],
    "tools": [
      "Map fields",
      "Respond",
      "S3",
      "Form",
      "HTTP request",
      "Switch"
    ],
    "nodes": 12,
    "slug": "flux-ai-image-generator-5a4204",
    "original": "Flux AI Image Generator",
    "id": "NSA-150",
    "stepIcons": [
      "node-form-trigger.svg",
      "fa-pen.svg",
      "node-http-request.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "S3",
        "s3-633df9.png"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "FLUX images to Drive",
    "description": "Generate images using FLUX on fal.ai and save the output to Google Drive.",
    "category": "Drive & Sheets",
    "steps": [
      "Manual start",
      "HTTP request",
      "Condition",
      "Google Drive"
    ],
    "tools": [
      "HTTP request",
      "Google Drive",
      "Manual start",
      "Wait",
      "Condition",
      "Map fields"
    ],
    "nodes": 9,
    "slug": "flux-dev-image-generation-fal-ai-to-google-drive-f547d8",
    "original": "Flux Dev Image Generation (Fal.ai) to Google Drive",
    "id": "NSA-151",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "node-if.svg",
      "googledrive-f12f3a.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Structured model output",
    "description": "Constrain an AI response to a defined format for downstream processing.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Map fields",
      "AI chain"
    ],
    "tools": [
      "Manual start",
      "Map fields",
      "AI chain",
      "Structured output",
      "Output parser autofixing",
      "OpenAI"
    ],
    "nodes": 7,
    "slug": "force-ai-to-use-a-specific-output-format-6a95f8",
    "original": "Force AI to use a specific output format",
    "id": "NSA-152",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-basic-llm-chain.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "Portrait image production",
    "description": "Generate 9:16 images using supplied content and brand guidelines.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Split items",
      "Split items",
      "Airtable"
    ],
    "tools": [
      "Manual start",
      "Map fields",
      "Airtable",
      "Remove duplicates",
      "Filter",
      "Split items",
      "Limit",
      "OpenAI",
      "HTTP request",
      "Wait",
      "Batch items",
      "Tool wikipedia"
    ],
    "nodes": 27,
    "slug": "generate-9-16-images-from-content-and-brand-guidelines-02869c",
    "original": "Generate 9 16 Images from Content and Brand Guidelines",
    "id": "NSA-153",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-split-out.svg",
      "node-split-out.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Remove Duplicates",
        "node-remove-duplicates.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ]
    ]
  },
  {
    "title": "Speech generation webhook",
    "description": "Accept text through a webhook and return speech generated by OpenAI.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "OpenAI",
      "Respond"
    ],
    "tools": [
      "Respond",
      "Webhook",
      "OpenAI"
    ],
    "nodes": 3,
    "slug": "generate-audio-from-text-using-openai-and-webhook-text-to-speech-workflow-e77b95",
    "original": "Generate audio from text using OpenAI and Webhook Text to Speech Workflow",
    "id": "NSA-154",
    "stepIcons": [
      "node-webhook.svg",
      "openai-96e911.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Instagram trend-based content",
    "description": "Use current topics as input for image generation and Instagram content ideas.",
    "category": "Social media",
    "steps": [
      "Schedule",
      "Batch items",
      "HTTP request",
      "Telegram"
    ],
    "tools": [
      "Condition",
      "Telegram",
      "Batch items",
      "Schedule",
      "Map fields",
      "Code",
      "HTTP request",
      "Merge",
      "PostgreSQL",
      "OpenAI",
      "Facebook graph api"
    ],
    "nodes": 27,
    "slug": "generate-instagram-content-from-top-trends-with-ai-image-generation-6485b2",
    "original": "Generate Instagram Content from Top Trends with AI Image Generation",
    "id": "NSA-155",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "fa-th-large.svg",
      "node-http-request.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "If",
        "node-if.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Postgres",
        "postgres-f533f1.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Facebook Graph API",
        "facebook-8f87c7.svg"
      ]
    ]
  },
  {
    "title": "SEO seed keyword research",
    "description": "Generate an initial set of search terms from a topic using an AI workflow.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Aggregate",
      "AI agent",
      "Finish"
    ],
    "tools": [
      "Claude",
      "Split items",
      "Map fields",
      "Aggregate",
      "AI agent",
      "Finish",
      "Manual start"
    ],
    "nodes": 7,
    "slug": "generate-seo-seed-keywords-using-ai-e21f00",
    "original": "Generate SEO Seed Keywords Using AI",
    "id": "NSA-156",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-aggregate.svg",
      "node-ai-agent.svg",
      "node-no-operation.svg"
    ],
    "nodeTypes": [
      [
        "Anthropic Chat Model",
        "anthropic-d1c7c3.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ]
    ]
  },
  {
    "title": "Schema-based SQL drafting",
    "description": "Generate a SQL query from a database schema for review before execution.",
    "category": "Databases",
    "steps": [
      "Chat",
      "Map fields",
      "Map fields",
      "Map fields"
    ],
    "tools": [
      "OpenAI",
      "Memory buffer window",
      "Finish",
      "My sql",
      "Map fields",
      "Convert to file",
      "Read write file",
      "Extract from file",
      "Chat",
      "AI agent",
      "Manual start",
      "Condition",
      "Merge"
    ],
    "nodes": 20,
    "slug": "generate-sql-queries-from-schema-only-ai-powered-85ef3a",
    "original": "Generate SQL queries from schema only - AI-powered",
    "id": "NSA-157",
    "stepIcons": [
      "node-chat-trigger.svg",
      "fa-pen.svg",
      "fa-pen.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "MySQL",
        "mysql-2257e4.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "Read/Write Files from Disk",
        "node-read-write-files-from-disk.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ]
    ]
  },
  {
    "title": "ElevenLabs speech generation",
    "description": "Pass text to the ElevenLabs API and collect the resulting audio.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "Condition",
      "HTTP request",
      "Respond"
    ],
    "tools": [
      "Condition",
      "Respond",
      "Webhook",
      "HTTP request"
    ],
    "nodes": 5,
    "slug": "generate-text-to-speech-using-elevenlabs-via-api-007dd8",
    "original": "Generate Text-to-Speech Using Elevenlabs via API",
    "id": "NSA-158",
    "stepIcons": [
      "node-webhook.svg",
      "node-if.svg",
      "node-http-request.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "If",
        "node-if.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "Image embeddings from descriptions",
    "description": "Summarise image content as text and use it to generate embeddings.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Edit image",
      "Merge",
      "Vector store in memory"
    ],
    "tools": [
      "Manual start",
      "Google Drive",
      "Edit image",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Merge",
      "Map fields",
      "Embeddings open ai",
      "OpenAI",
      "Vector store in memory"
    ],
    "nodes": 13,
    "slug": "generating-image-embeddings-via-textual-summarisation-bfe26f",
    "original": "Generating Image Embeddings via Textual Summarisation",
    "id": "NSA-159",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-edit-image.svg",
      "node-merge.svg",
      "node-simple-vector-store.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Simple Vector Store",
        "node-simple-vector-store.svg"
      ]
    ]
  },
  {
    "title": "Airtable queries from Obsidian",
    "description": "Use an AI workflow to retrieve Airtable information for Obsidian notes.",
    "category": "Airtable",
    "steps": [
      "Webhook",
      "AI agent",
      "Respond"
    ],
    "tools": [
      "Airtable tool",
      "OpenAI",
      "AI agent",
      "Respond",
      "Webhook"
    ],
    "nodes": 5,
    "slug": "get-airtable-data-via-ai-and-obsidian-notes-c669a7",
    "original": "Get Airtable data via AI and Obsidian Notes",
    "id": "NSA-160",
    "stepIcons": [
      "node-webhook.svg",
      "node-ai-agent.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ]
    ]
  },
  {
    "title": "Gmail draft responder",
    "description": "Read an incoming Gmail message and generate a draft reply for review.",
    "category": "Email",
    "steps": [
      "Gmail trigger",
      "AI chain",
      "AI chain",
      "Gmail"
    ],
    "tools": [
      "Gmail trigger",
      "Condition",
      "Structured output",
      "OpenAI",
      "Gmail",
      "AI chain"
    ],
    "nodes": 8,
    "slug": "gmail-ai-auto-responder-create-draft-replies-to-incoming-emails-11ca99",
    "original": "Gmail AI Auto-Responder Create Draft Replies to incoming emails",
    "id": "NSA-161",
    "stepIcons": [
      "gmail-08c365.svg",
      "node-basic-llm-chain.svg",
      "node-basic-llm-chain.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Hacker News job listings",
    "description": "Collect posts from the hiring thread and parse job details into records.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Filter",
      "Map fields",
      "Airtable"
    ],
    "tools": [
      "Manual start",
      "Split items",
      "OpenAI",
      "Structured output",
      "HTTP request",
      "Map fields",
      "Filter",
      "AI chain",
      "Code",
      "Limit",
      "Airtable"
    ],
    "nodes": 15,
    "slug": "hacker-news-job-listing-scraper-and-parser-491d87",
    "original": "Hacker News Job Listing Scraper and Parser",
    "id": "NSA-162",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-filter.svg",
      "fa-pen.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ]
    ]
  },
  {
    "title": "Hacker News historical digest",
    "description": "Look back at popular Hacker News stories from the same date in earlier years.",
    "category": "Integrations",
    "steps": [
      "Schedule",
      "Split items",
      "Merge",
      "Telegram"
    ],
    "tools": [
      "AI chain",
      "Gemini",
      "Schedule",
      "Code",
      "Map fields",
      "Split items",
      "HTTP request",
      "Html",
      "Merge",
      "Aggregate",
      "Telegram"
    ],
    "nodes": 13,
    "slug": "hacker-news-throwback-machine-see-what-was-hot-on-this-day-every-year-4870ed",
    "original": "Hacker News Throwback Machine - See What Was Hot on This Day, Every Year!",
    "id": "NSA-163",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-split-out.svg",
      "node-merge.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ]
    ]
  },
  {
    "title": "Hacker News video production",
    "description": "Use a Hacker News story as input for a video content workflow.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "OpenAI",
      "HTTP request",
      "HTTP request"
    ],
    "tools": [
      "Manual start",
      "Hacker news",
      "Batch items",
      "OpenAI",
      "Tool http request",
      "Structured output",
      "S3",
      "Map fields",
      "HTTP request",
      "Wait",
      "Condition",
      "Limit",
      "AI agent",
      "Dropbox",
      "Google Drive",
      "Microsoft one drive",
      "You tube",
      "Twitter",
      "Linked in"
    ],
    "nodes": 39,
    "slug": "hacker-news-to-video-content-7ef842",
    "original": "Hacker News to Video Content",
    "id": "NSA-164",
    "stepIcons": [
      "node-manual-trigger.svg",
      "openai-96e911.svg",
      "node-http-request.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Hacker News",
        "hackernews-4002d4.png"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "S3",
        "s3-633df9.png"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Dropbox",
        "dropbox-d2c7f1.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Microsoft OneDrive",
        "onedrive-e4a9f9.svg"
      ],
      [
        "YouTube",
        "youtube-c7e53e.png"
      ],
      [
        "X (Formerly Twitter)",
        "x-51f39b.svg"
      ],
      [
        "LinkedIn",
        "linkedin-f91d8e.svg"
      ]
    ]
  },
  {
    "title": "Appointment lead follow-up",
    "description": "Coordinate appointment enquiries and follow-up messages with Twilio and Cal.com.",
    "category": "Integrations",
    "steps": [
      "Twilio trigger",
      "Airtable",
      "AI agent",
      "Twilio"
    ],
    "tools": [
      "Twilio trigger",
      "OpenAI",
      "Airtable",
      "Twilio",
      "Schedule",
      "Switch",
      "Structured output",
      "Output parser autofixing",
      "AI chain",
      "Tool http request",
      "AI agent"
    ],
    "nodes": 24,
    "slug": "handling-appointment-leads-and-follow-up-with-twilio-cal-com-and-ai-3b690c",
    "original": "Handling Appointment Leads and Follow-up With Twilio, Cal.com and AI",
    "id": "NSA-165",
    "stepIcons": [
      "twilio-2a6202.svg",
      "airtable-7eb7cb.svg",
      "node-ai-agent.svg",
      "twilio-2a6202.svg"
    ],
    "nodeTypes": [
      [
        "Twilio Trigger",
        "twilio-2a6202.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Twilio",
        "twilio-2a6202.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Job application intake",
    "description": "Collect applications in n8n Forms and process the submitted information with AI.",
    "category": "Airtable",
    "steps": [
      "Form",
      "Text classifier",
      "Airtable",
      "Form"
    ],
    "tools": [
      "Extract from file",
      "OpenAI",
      "Structured output",
      "Form",
      "Airtable",
      "Text classifier",
      "HTTP request",
      "AI chain"
    ],
    "nodes": 15,
    "slug": "handling-job-application-submissions-with-ai-and-n8n-forms-7adc56",
    "original": "Handling Job Application Submissions with AI and n8n Forms",
    "id": "NSA-166",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-text-classifier.svg",
      "airtable-7eb7cb.svg",
      "node-form-trigger.svg"
    ],
    "nodeTypes": [
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "n8n Form",
        "node-form-trigger.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Self-hosted deep research",
    "description": "Research a topic using Apify and OpenAI o3 in a workflow hosted on your n8n instance.",
    "category": "Research & analytics",
    "steps": [
      "Sub-workflow",
      "Batch items",
      "HTTP request",
      "Map fields"
    ],
    "tools": [
      "Structured output",
      "Map fields",
      "OpenAI",
      "Form",
      "AI chain",
      "Split items",
      "Finish",
      "HTTP request",
      "Markdown",
      "Batch items",
      "Sub-workflow",
      "Run workflow",
      "Execution data",
      "Switch",
      "Filter",
      "Notion",
      "Condition",
      "Gemini",
      "Merge",
      "Code",
      "Aggregate"
    ],
    "nodes": 66,
    "slug": "host-your-own-ai-deep-research-agent-with-n8n-apify-and-openai-o3-f5a104",
    "original": "Host Your Own AI Deep Research Agent with n8n, Apify and OpenAI o3",
    "id": "NSA-167",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "fa-th-large.svg",
      "node-http-request.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "n8n Form",
        "node-form-trigger.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Execution Data",
        "node-execution-data.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ]
    ]
  },
  {
    "title": "Voice-enabled helpdesk",
    "description": "Transcribe audio requests and use them as input to an HR and IT helpdesk assistant.",
    "category": "People & hiring",
    "steps": [
      "Telegram trigger",
      "Switch",
      "AI agent",
      "Telegram"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Extract from file",
      "Vector store pgvector",
      "Embeddings open ai",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Telegram trigger",
      "Switch",
      "OpenAI",
      "Telegram",
      "AI agent",
      "Memory postgres chat",
      "Tool vector store",
      "Map fields"
    ],
    "nodes": 21,
    "slug": "hr-it-helpdesk-chatbot-with-audio-transcription-84e067",
    "original": "HR & IT Helpdesk Chatbot with Audio Transcription",
    "id": "NSA-168",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-switch.svg",
      "node-ai-agent.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Postgres PGVector Store",
        "postgres-f533f1.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Postgres Chat Memory",
        "postgres-f533f1.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Job posting and evaluation",
    "description": "Use AI to help prepare recruitment posts and evaluate candidate material.",
    "category": "People & hiring",
    "steps": [
      "Form",
      "AI agent",
      "Map fields",
      "Airtable"
    ],
    "tools": [
      "Form",
      "Airtable",
      "Google Drive",
      "Map fields",
      "Extract from file",
      "AI agent",
      "OpenAI",
      "Airtable tool",
      "Structured output",
      "Condition",
      "Email send",
      "Google calendar tool"
    ],
    "nodes": 30,
    "slug": "hr-job-posting-and-evaluation-with-ai-01636b",
    "original": "HR Job Posting and Evaluation with AI",
    "id": "NSA-169",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-ai-agent.svg",
      "fa-pen.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "n8n Form",
        "node-form-trigger.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ]
    ]
  },
  {
    "title": "Telegram image generator",
    "description": "Request an image in Telegram and generate the result with OpenAI.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Merge",
      "Aggregate",
      "Telegram"
    ],
    "tools": [
      "Telegram trigger",
      "OpenAI",
      "Telegram",
      "Merge",
      "Aggregate"
    ],
    "nodes": 5,
    "slug": "image-creation-with-openai-and-telegram-0639d2",
    "original": "Image Creation with OpenAI and Telegram",
    "id": "NSA-170",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-merge.svg",
      "node-aggregate.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ]
    ]
  },
  {
    "title": "Open-Meteo forecast assistant",
    "description": "Retrieve forecast data from Open-Meteo and use AI to interpret the results.",
    "category": "Integrations",
    "steps": [
      "Chat",
      "AI agent"
    ],
    "tools": [
      "Chat",
      "OpenAI",
      "AI agent",
      "Memory buffer window",
      "Tool http request"
    ],
    "nodes": 6,
    "slug": "integrating-ai-with-open-meteo-api-for-enhanced-weather-forecasting-783cb4",
    "original": "Integrating AI with Open-Meteo API for Enhanced Weather Forecasting",
    "id": "NSA-171",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ]
    ]
  },
  {
    "title": "Web search result ranking",
    "description": "Search with Brave and re-rank the retrieved material using Gemini.",
    "category": "Research & analytics",
    "steps": [
      "Webhook",
      "AI chain",
      "Code",
      "Respond"
    ],
    "tools": [
      "Date time",
      "Webhook",
      "Output parser autofixing",
      "Structured output",
      "Code",
      "Respond",
      "AI chain",
      "HTTP request",
      "Claude",
      "OpenAI",
      "Gemini"
    ],
    "nodes": 16,
    "slug": "intelligent-web-query-and-semantic-re-ranking-flow-using-brave-and-google-d2107c",
    "original": "Intelligent Web Query and Semantic Re-Ranking Flow using Brave and Google Gemini",
    "id": "NSA-172",
    "stepIcons": [
      "node-webhook.svg",
      "node-basic-llm-chain.svg",
      "node-code.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Date & Time",
        "fa-clock.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Anthropic Chat Model",
        "anthropic-d1c7c3.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ]
    ]
  },
  {
    "title": "FLUX image inpainting",
    "description": "Use FLUX.1 Fill to edit selected regions of an image.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "HTTP request",
      "Condition",
      "Respond"
    ],
    "tools": [
      "Merge",
      "Respond",
      "Wait",
      "Condition",
      "HTTP request",
      "Map fields",
      "Webhook",
      "Html",
      "Finish"
    ],
    "nodes": 12,
    "slug": "interactive-image-editor-with-flux-1-fill-tool-for-inpainting-3ccb72",
    "original": "Interactive Image Editor with FLUX.1 Fill Tool for Inpainting",
    "id": "NSA-173",
    "stepIcons": [
      "node-webhook.svg",
      "node-http-request.svg",
      "node-if.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ]
    ]
  },
  {
    "title": "HTTP tool demonstration",
    "description": "Explore how an agent uses an HTTP tool to request external information.",
    "category": "Integrations",
    "steps": [
      "Manual start",
      "Map fields",
      "AI agent"
    ],
    "tools": [
      "OpenAI",
      "Tool http request",
      "Map fields",
      "AI agent",
      "Manual start"
    ],
    "nodes": 9,
    "slug": "introduction-to-the-http-tool-839b22",
    "original": "Introduction to the HTTP Tool",
    "id": "NSA-174",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ]
    ]
  },
  {
    "title": "IT knowledge chat in Slack",
    "description": "Let an operations team ask questions about its knowledge base through Slack.",
    "category": "Slack",
    "steps": [
      "Webhook",
      "Condition",
      "Slack",
      "Slack"
    ],
    "tools": [
      "Respond",
      "OpenAI",
      "Finish",
      "Memory buffer window",
      "Condition",
      "Slack",
      "Webhook",
      "Tool workflow",
      "AI agent"
    ],
    "nodes": 11,
    "slug": "it-ops-ai-slackbot-workflow-chat-with-your-knowledge-base-46acf8",
    "original": "IT Ops AI SlackBot Workflow - Chat with your knowledge base",
    "id": "NSA-175",
    "stepIcons": [
      "node-webhook.svg",
      "node-if.svg",
      "slack-ab55ca.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Confluence knowledge retrieval",
    "description": "Expose Confluence information as a knowledge tool for a workflow.",
    "category": "Integrations",
    "steps": [
      "Sub-workflow",
      "HTTP request",
      "Map fields"
    ],
    "tools": [
      "Sub-workflow",
      "HTTP request",
      "Map fields"
    ],
    "nodes": 3,
    "slug": "kb-tool-confluence-knowledge-base-fcedca",
    "original": "KB Tool - Confluence Knowledge Base",
    "id": "NSA-176",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-http-request.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Hacker News resource finder",
    "description": "Gather recommendations from Hacker News for a topic selected by the user.",
    "category": "Research & analytics",
    "steps": [
      "Form",
      "HTTP request",
      "AI chain",
      "Finish"
    ],
    "tools": [
      "Gemini",
      "AI chain",
      "Hacker news",
      "HTTP request",
      "Aggregate",
      "Split items",
      "Form",
      "Email send",
      "Markdown",
      "Finish"
    ],
    "nodes": 10,
    "slug": "learn-anything-from-hn-get-top-resource-recommendations-from-hacker-news-6fb3f6",
    "original": "Learn Anything from HN - Get Top Resource Recommendations from Hacker News",
    "id": "NSA-177",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-http-request.svg",
      "node-basic-llm-chain.svg",
      "node-no-operation.svg"
    ],
    "nodeTypes": [
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Hacker News",
        "hackernews-4002d4.png"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ]
    ]
  },
  {
    "title": "Lemlist sales assistant",
    "description": "Connect Lemlist sales activity to a GPT-powered processing workflow.",
    "category": "AI assistants",
    "steps": [
      "Lemlist trigger",
      "Merge",
      "Hubspot",
      "Slack"
    ],
    "tools": [
      "Lemlist",
      "Hubspot",
      "Switch",
      "Merge",
      "HTTP request",
      "Slack",
      "Lemlist trigger",
      "OpenAI"
    ],
    "nodes": 12,
    "slug": "lemlist-gpt-3-supercharge-your-sales-workflows-c0def5",
    "original": "lemlist GPT-3 Supercharge your sales workflows",
    "id": "NSA-178",
    "stepIcons": [
      "lemlist-4b1cf0.svg",
      "node-merge.svg",
      "hubspot-bdb4a8.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Lemlist",
        "lemlist-4b1cf0.svg"
      ],
      [
        "HubSpot",
        "hubspot-bdb4a8.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Lemlist Trigger",
        "lemlist-4b1cf0.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "LINE calendar and inbox assistant",
    "description": "Connect a LINE conversation to Google Calendar and Gmail tools.",
    "category": "Integrations",
    "steps": [
      "Webhook",
      "AI agent",
      "Switch",
      "HTTP request"
    ],
    "tools": [
      "AI agent",
      "Memory buffer window",
      "OpenAI",
      "Tool wikipedia",
      "Switch",
      "Webhook",
      "Map fields",
      "HTTP request",
      "Google calendar tool",
      "Gmail tool"
    ],
    "nodes": 14,
    "slug": "line-assistant-with-google-calendar-and-gmail-integration-aa0617",
    "original": "LINE Assistant with Google Calendar and Gmail Integration",
    "id": "NSA-179",
    "stepIcons": [
      "node-webhook.svg",
      "node-ai-agent.svg",
      "node-switch.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ]
    ]
  },
  {
    "title": "Local model performance comparison",
    "description": "Test multiple local language models and record their results for comparison.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "Date time",
      "Date time",
      "Google Sheets"
    ],
    "tools": [
      "HTTP request",
      "Chat",
      "Date time",
      "OpenAI",
      "Code",
      "Google Sheets",
      "Map fields",
      "Split items",
      "AI chain"
    ],
    "nodes": 12,
    "slug": "local-multi-llm-testing-performance-tracker-0b7238",
    "original": "Local Multi-LLM Testing & Performance Tracker",
    "id": "NSA-180",
    "stepIcons": [
      "node-chat-trigger.svg",
      "fa-clock.svg",
      "fa-clock.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Date & Time",
        "fa-clock.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Citations for retrieved files",
    "description": "Add source references to answers based on material retrieved from files.",
    "category": "Research & analytics",
    "steps": [
      "Chat",
      "OpenAI",
      "Map fields",
      "Code"
    ],
    "tools": [
      "Aggregate",
      "Memory buffer window",
      "Chat",
      "OpenAI",
      "HTTP request",
      "Split items",
      "Map fields",
      "Markdown",
      "Code"
    ],
    "nodes": 12,
    "slug": "make-openai-citation-for-file-retrieval-rag-ede466",
    "original": "Make OpenAI Citation for File Retrieval RAG",
    "id": "NSA-181",
    "stepIcons": [
      "node-chat-trigger.svg",
      "openai-96e911.svg",
      "fa-pen.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ]
    ]
  },
  {
    "title": "Adobe PDF processing",
    "description": "Connect PDF processing steps to the Adobe developer API.",
    "category": "Documents",
    "steps": [
      "Manual start",
      "Merge",
      "HTTP request",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Sub-workflow",
      "Map fields",
      "Dropbox",
      "Merge",
      "Wait",
      "Switch"
    ],
    "nodes": 14,
    "slug": "manipulate-pdf-with-adobe-developer-api-cc2c48",
    "original": "Manipulate PDF with Adobe developer API",
    "id": "NSA-182",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-merge.svg",
      "node-http-request.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Dropbox",
        "dropbox-d2c7f1.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Outlook contact-aware assistant",
    "description": "Use Monday.com and Airtable contact information in an Outlook email workflow.",
    "category": "Email",
    "steps": [
      "Manual start",
      "Merge",
      "Outlook",
      "Outlook"
    ],
    "tools": [
      "Manual start",
      "Outlook",
      "OpenAI",
      "Structured output",
      "Condition",
      "AI agent",
      "Schedule",
      "Monday com",
      "Airtable",
      "Markdown",
      "Map fields",
      "Batch items",
      "Merge"
    ],
    "nodes": 20,
    "slug": "microsoft-outlook-ai-email-assistant-with-contact-support-from-monday-and-948493",
    "original": "Microsoft Outlook AI Email Assistant with contact support from Monday and Airtable",
    "id": "NSA-183",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-merge.svg",
      "outlook-0dd583.svg",
      "outlook-0dd583.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Microsoft Outlook",
        "outlook-0dd583.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Monday.com",
        "mondaycom-83012f.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ]
    ]
  },
  {
    "title": "E-commerce email routing",
    "description": "Classify incoming e-commerce email and route each message according to its intent.",
    "category": "Email",
    "steps": [
      "Form",
      "Text classifier",
      "Email send",
      "Google Sheets"
    ],
    "tools": [
      "Form",
      "Text classifier",
      "OpenAI",
      "Email send",
      "Google Sheets"
    ],
    "nodes": 13,
    "slug": "modular-customizable-ai-powered-email-routing-text-classifier-for-ecommerc-664fca",
    "original": "Modular & Customizable AI-Powered Email Routing Text Classifier for eCommerce",
    "id": "NSA-184",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-text-classifier.svg",
      "node-send-mail.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ]
    ]
  },
  {
    "title": "MongoDB movie recommendations",
    "description": "Retrieve movie records from MongoDB to support a conversational recommendation agent.",
    "category": "Databases",
    "steps": [
      "Chat",
      "AI agent"
    ],
    "tools": [
      "OpenAI",
      "Mongo db tool",
      "Memory buffer window",
      "Chat",
      "Tool workflow",
      "AI agent"
    ],
    "nodes": 6,
    "slug": "mongodb-ai-agent-intelligent-movie-recommendations-9f0ae0",
    "original": "MongoDB AI Agent - Intelligent Movie Recommendations",
    "id": "NSA-185",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "MongoDB",
        "mongodb-380da6.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Spotify playlist archive",
    "description": "Archive tracks on a monthly schedule and classify them for playlists.",
    "category": "Integrations",
    "steps": [
      "Schedule",
      "Map fields",
      "AI chain",
      "Spotify"
    ],
    "tools": [
      "Map fields",
      "Code",
      "HTTP request",
      "Split items",
      "Claude",
      "Spotify",
      "Structured output",
      "Filter",
      "Merge",
      "Limit",
      "Google Sheets",
      "Schedule",
      "Finish",
      "AI chain"
    ],
    "nodes": 30,
    "slug": "monthly-spotify-track-archiving-and-playlist-classification-d42a42",
    "original": "Monthly Spotify Track Archiving and Playlist Classification",
    "id": "NSA-186",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "fa-pen.svg",
      "node-basic-llm-chain.svg",
      "spotify-12bf96.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Spotify",
        "spotify-12bf96.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Anthropic Chat Model",
        "anthropic-d1c7c3.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Video voice-over production",
    "description": "Analyse video content and generate narration for a voice-over.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Split items",
      "Edit image",
      "Wait"
    ],
    "tools": [
      "OpenAI",
      "Code",
      "Split items",
      "HTTP request",
      "Convert to file",
      "Manual start",
      "Aggregate",
      "Google Drive",
      "Wait",
      "Batch items",
      "Edit image",
      "AI chain"
    ],
    "nodes": 14,
    "slug": "narrating-over-a-video-using-multimodal-ai-89f3a9",
    "original": "Narrating over a Video using Multimodal AI",
    "id": "NSA-187",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-split-out.svg",
      "node-edit-image.svg",
      "node-wait.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Vector nearest-neighbour search",
    "description": "Find similar records in a vector database using nearest-neighbour search.",
    "category": "Research & analytics",
    "steps": [
      "Sub-workflow",
      "Map fields",
      "Map fields",
      "Map fields"
    ],
    "tools": [
      "HTTP request",
      "Code",
      "Map fields",
      "Condition",
      "Sub-workflow"
    ],
    "nodes": 10,
    "slug": "nearest-neighbour-search-with-a-vector-database-823757",
    "original": "Vector Database as a Big Data Analysis Tool for AI Agents [2 2 KNN]",
    "id": "NSA-188",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "fa-pen.svg",
      "fa-pen.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ]
    ]
  },
  {
    "title": "Notion assistant generator",
    "description": "Use information in Notion to configure an AI assistant.",
    "category": "Notion",
    "steps": [
      "Chat",
      "Map fields",
      "Map fields",
      "Map fields"
    ],
    "tools": [
      "Notion",
      "Map fields",
      "Output parser autofixing",
      "Claude",
      "Code",
      "Structured output",
      "Switch",
      "AI agent",
      "Chat",
      "Text classifier"
    ],
    "nodes": 18,
    "slug": "notion-ai-assistant-generator-c7dd7e",
    "original": "Notion AI Assistant Generator",
    "id": "NSA-189",
    "stepIcons": [
      "node-chat-trigger.svg",
      "fa-pen.svg",
      "fa-pen.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "Anthropic Chat Model",
        "anthropic-d1c7c3.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ]
    ]
  },
  {
    "title": "Notion knowledge chat",
    "description": "Retrieve material from a Notion knowledge base to answer questions.",
    "category": "Notion",
    "steps": [
      "Chat",
      "Notion",
      "Map fields",
      "AI agent"
    ],
    "tools": [
      "OpenAI",
      "Tool http request",
      "Notion",
      "Memory buffer window",
      "Map fields",
      "AI agent",
      "Chat"
    ],
    "nodes": 8,
    "slug": "notion-knowledge-base-ai-assistant-300677",
    "original": "Notion knowledge base AI assistant",
    "id": "NSA-190",
    "stepIcons": [
      "node-chat-trigger.svg",
      "notion-026cad.svg",
      "fa-pen.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ]
    ]
  },
  {
    "title": "Notion indexing in Pinecone",
    "description": "Transform Notion content into vectors and store them in Pinecone.",
    "category": "Notion",
    "steps": [
      "Notion trigger",
      "Notion",
      "Summarize",
      "Vector store pinecone"
    ],
    "tools": [
      "Text splitter token splitter",
      "Notion trigger",
      "Notion",
      "Filter",
      "Summarize",
      "Document default data loader",
      "Embeddings google gemini",
      "Vector store pinecone"
    ],
    "nodes": 8,
    "slug": "notion-to-pinecone-vector-store-integration-2c038b",
    "original": "Notion to Pinecone Vector Store Integration",
    "id": "NSA-191",
    "stepIcons": [
      "notion-026cad.svg",
      "notion-026cad.svg",
      "node-summarize.svg",
      "pinecone-411e41.svg"
    ],
    "nodeTypes": [
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "Notion Trigger",
        "notion-026cad.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Summarize",
        "node-summarize.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Embeddings Google Gemini",
        "google-a15256.svg"
      ],
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ]
    ]
  },
  {
    "title": "Obsidian notes as a podcast",
    "description": "Convert written notes to speech and make the audio available through a podcast feed.",
    "category": "Integrations",
    "steps": [
      "Webhook",
      "Merge",
      "Aggregate",
      "Google Sheets"
    ],
    "tools": [
      "OpenAI",
      "Webhook",
      "HTTP request",
      "Merge",
      "Aggregate",
      "Map fields",
      "Respond",
      "Google Sheets",
      "Code"
    ],
    "nodes": 15,
    "slug": "obsidian-notes-read-aloud-using-ai-available-as-a-podcast-feed-1d9631",
    "original": "Obsidian Notes Read Aloud using AI Available as a Podcast Feed",
    "id": "NSA-192",
    "stepIcons": [
      "node-webhook.svg",
      "node-merge.svg",
      "node-aggregate.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ]
    ]
  },
  {
    "title": "Deep research workflow",
    "description": "Break a research request into steps and assemble information from web sources.",
    "category": "Research & analytics",
    "steps": [
      "Chat",
      "Code",
      "Code",
      "AI agent"
    ],
    "tools": [
      "Chat",
      "AI chain",
      "Lm chat open router",
      "Code",
      "HTTP request",
      "AI agent",
      "Batch items",
      "Memory buffer window",
      "Tool wikipedia"
    ],
    "nodes": 14,
    "slug": "open-deep-research-ai-powered-autonomous-research-workflow-402ff3",
    "original": "Open Deep Research - AI-Powered Autonomous Research Workflow",
    "id": "NSA-193",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-code.svg",
      "node-code.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ]
    ]
  },
  {
    "title": "OpenAI assistant tools",
    "description": "Connect custom tools to an OpenAI assistant for use during a conversation.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Condition",
      "Summarize",
      "Map fields"
    ],
    "tools": [
      "Manual chat trigger",
      "Open ai assistant",
      "Sub-workflow",
      "Code",
      "Condition",
      "Map fields",
      "Tool workflow",
      "Summarize",
      "Merge",
      "Tool code"
    ],
    "nodes": 12,
    "slug": "openai-assistant-with-custom-tools-405a4f",
    "original": "OpenAI assistant with custom tools",
    "id": "NSA-194",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-if.svg",
      "node-summarize.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Chat Trigger",
        "fa-comments.svg"
      ],
      [
        "OpenAI Assistant",
        "fa-robot.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Summarize",
        "node-summarize.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Code Tool",
        "fa-code.svg"
      ]
    ]
  },
  {
    "title": "OpenAI file chat starter",
    "description": "Upload a file, create an assistant and ask questions about its contents.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "OpenAI"
    ],
    "tools": [
      "Manual start",
      "Google Drive",
      "Chat",
      "OpenAI"
    ],
    "nodes": 6,
    "slug": "openai-assistant-workflow-upload-file-create-an-assistant-chat-with-it-4467d3",
    "original": "OpenAI Assistant workflow upload file, create an Assistant, chat with it!",
    "id": "NSA-195",
    "stepIcons": [
      "node-chat-trigger.svg",
      "openai-96e911.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "OpenAI multimodal examples",
    "description": "Explore text, image and speech tasks using ChatGPT, DALL·E and Whisper.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Map fields",
      "OpenAI",
      "Html"
    ],
    "tools": [
      "Manual start",
      "OpenAI",
      "Code",
      "HTTP request",
      "Map fields",
      "Html",
      "Read binary files"
    ],
    "nodes": 17,
    "slug": "openai-examples-chatgpt-dalle-2-whisper-1-5-in-1-660c7c",
    "original": "OpenAI examples ChatGPT, DALLE-2, Whisper-1 – 5-in-1",
    "id": "NSA-196",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "openai-96e911.svg",
      "node-html.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Read Binary Files",
        "fa-file-import.svg"
      ]
    ]
  },
  {
    "title": "Social post drafting",
    "description": "Generate a short social post from a prompt using OpenAI.",
    "category": "Social media",
    "steps": [
      "Manual start",
      "Function item",
      "Map fields",
      "Airtable"
    ],
    "tools": [
      "Manual start",
      "Function item",
      "HTTP request",
      "Airtable",
      "Map fields"
    ],
    "nodes": 5,
    "slug": "openai-powered-tweet-generator-e65521",
    "original": "OpenAI-powered tweet generator",
    "id": "NSA-197",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-code.svg",
      "fa-pen.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Function Item",
        "fa-code.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Printify listing copy",
    "description": "Review product titles and descriptions and update the corresponding listings in Printify.",
    "category": "Integrations",
    "steps": [
      "Manual start",
      "Batch items",
      "Condition",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Split items",
      "Batch items",
      "Tool calculator",
      "Tool wikipedia",
      "Map fields",
      "Google sheets trigger",
      "Google Sheets",
      "Condition",
      "Code",
      "OpenAI"
    ],
    "nodes": 20,
    "slug": "optimize-update-printify-title-and-description-workflow-bba883",
    "original": "Optimize & Update Printify Title and Description Workflow",
    "id": "NSA-198",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-th-large.svg",
      "node-if.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Calculator",
        "node-calculator.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Google Sheets Trigger",
        "googlesheets-292b17.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Local file organisation",
    "description": "Use an AI workflow to plan and organise files in a configured directory.",
    "category": "AI assistants",
    "steps": [
      "Local file trigger",
      "Execute command",
      "AI chain",
      "Execute command"
    ],
    "tools": [
      "Local file trigger",
      "Execute command",
      "Map fields",
      "Lm chat mistral cloud",
      "Structured output",
      "Condition",
      "Split items",
      "AI chain"
    ],
    "nodes": 10,
    "slug": "organise-your-local-file-directories-with-ai-99dc59",
    "original": "Organise Your Local File Directories With AI",
    "id": "NSA-199",
    "stepIcons": [
      "node-local-file-trigger.svg",
      "node-execute-command.svg",
      "node-basic-llm-chain.svg",
      "node-execute-command.svg"
    ],
    "nodeTypes": [
      [
        "Local File Trigger",
        "node-local-file-trigger.svg"
      ],
      [
        "Execute Command",
        "node-execute-command.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Mistral Cloud Chat Model",
        "mistral-a6b05b.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "PDF extraction to Airtable",
    "description": "Parse a PDF with LlamaParse and save the extracted data into Airtable.",
    "category": "Documents",
    "steps": [
      "Webhook",
      "OpenAI",
      "Airtable",
      "Airtable"
    ],
    "tools": [
      "Google Drive",
      "HTTP request",
      "Google drive trigger",
      "Airtable",
      "Map fields",
      "Code",
      "Webhook"
    ],
    "nodes": 9,
    "slug": "parse-pdf-with-llamaparse-and-save-to-airtable-0706d8",
    "original": "Parse PDF with LlamaParse and save to Airtable",
    "id": "NSA-200",
    "stepIcons": [
      "node-webhook.svg",
      "openai-96e911.svg",
      "airtable-7eb7cb.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "LlamaParse",
        "llamaparse.svg"
      ],
      [
        "Google Drive Trigger",
        "googledrive-f12f3a.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ]
    ]
  },
  {
    "title": "Perplexity research to HTML",
    "description": "Research a topic with Perplexity and turn the output into HTML content.",
    "category": "Research & analytics",
    "steps": [
      "Webhook",
      "AI agent",
      "Condition",
      "Respond"
    ],
    "tools": [
      "OpenAI",
      "Structured output",
      "Webhook",
      "Respond",
      "Telegram",
      "AI chain",
      "Finish",
      "Condition",
      "Map fields",
      "Sub-workflow",
      "AI agent",
      "Tool workflow",
      "HTTP request"
    ],
    "nodes": 38,
    "slug": "perplexity-research-to-html-ai-powered-content-creation-69608e",
    "original": "Perplexity Research to HTML AI-Powered Content Creation",
    "id": "NSA-201",
    "stepIcons": [
      "node-webhook.svg",
      "node-ai-agent.svg",
      "node-if.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "WooCommerce shopping assistant",
    "description": "Retrieve product context from Drive to support a shopping chat for WooCommerce.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "HTTP request",
      "Google Drive",
      "Vector store qdrant"
    ],
    "tools": [
      "Chat",
      "Memory buffer window",
      "Tool calculator",
      "Map fields",
      "OpenAI",
      "Tool vector store",
      "Vector store qdrant",
      "Embeddings open ai",
      "Woo commerce tool",
      "Extract fields",
      "Google Drive",
      "Document default data loader",
      "Text splitter token splitter",
      "Manual start",
      "HTTP request",
      "AI agent"
    ],
    "nodes": 21,
    "slug": "personal-shopper-chatbot-for-woocommerce-with-rag-using-google-drive-and-o-2b99ed",
    "original": "Personal Shopper Chatbot for WooCommerce with RAG using Google Drive and OpenAI",
    "id": "NSA-202",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "googledrive-f12f3a.svg",
      "qdrant-0b6590.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Calculator",
        "node-calculator.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Vector Store Question Answer Tool",
        "node-vector-store-question-answer-tool.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "WooCommerce",
        "woocommerce-3ec4eb.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "YouTube updates to X",
    "description": "Share a post on X when a new YouTube video becomes available.",
    "category": "Social media",
    "steps": [
      "Schedule",
      "You tube",
      "OpenAI",
      "Twitter"
    ],
    "tools": [
      "Twitter",
      "OpenAI",
      "You tube",
      "Schedule"
    ],
    "nodes": 4,
    "slug": "post-new-youtube-videos-to-x-a1396f",
    "original": "Post New YouTube Videos to X",
    "id": "NSA-203",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "youtube-c7e53e.png",
      "openai-96e911.svg",
      "x-51f39b.svg"
    ],
    "nodeTypes": [
      [
        "X (Formerly Twitter)",
        "x-51f39b.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "YouTube",
        "youtube-c7e53e.png"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ]
    ]
  },
  {
    "title": "CSV preparation with GPT-4",
    "description": "Use GPT-4 to help prepare CSV data for downstream processing.",
    "category": "Documents",
    "steps": [
      "Manual start",
      "Batch items",
      "Spreadsheet file",
      "Write binary file"
    ],
    "tools": [
      "Manual start",
      "OpenAI",
      "Batch items",
      "Map fields",
      "Item lists",
      "Spreadsheet file",
      "Write binary file",
      "Move binary data"
    ],
    "nodes": 9,
    "slug": "prepare-csv-files-with-gpt-4-fc53d7",
    "original": "Prepare CSV files with GPT-4",
    "id": "NSA-204",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-th-large.svg",
      "fa-table.svg",
      "fa-file-export.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Item Lists",
        "itemlists-8d17a3.svg"
      ],
      [
        "Spreadsheet File",
        "fa-table.svg"
      ],
      [
        "Write Binary File",
        "fa-file-export.svg"
      ],
      [
        "Convert to/from binary data",
        "fa-exchange-alt.svg"
      ]
    ]
  },
  {
    "title": "Self-hosted Ollama assistant",
    "description": "Connect a locally hosted Ollama model to a private chat workflow.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "AI chain",
      "Map fields"
    ],
    "tools": [
      "Chat",
      "AI chain",
      "Lm ollama",
      "Map fields"
    ],
    "nodes": 6,
    "slug": "private-local-ollama-self-hosted-ai-assistant-25a61e",
    "original": "Private & Local Ollama Self-Hosted AI Assistant",
    "id": "NSA-205",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-basic-llm-chain.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Ollama Model",
        "ollama-4365d3.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Gemini object detection",
    "description": "Describe an object in a prompt and use Gemini to locate it in an image.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Edit image",
      "Map fields",
      "Edit image"
    ],
    "tools": [
      "Manual start",
      "Map fields",
      "HTTP request",
      "Code",
      "Edit image"
    ],
    "nodes": 7,
    "slug": "prompt-based-object-detection-with-gemini-2-0-b2e3f0",
    "original": "Prompt-based Object Detection with Gemini 2.0",
    "id": "NSA-206",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-edit-image.svg",
      "fa-pen.svg",
      "node-edit-image.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ]
    ]
  },
  {
    "title": "Proxmox operations assistant",
    "description": "Connect a conversational workflow to configured Proxmox management actions.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "Switch",
      "HTTP request",
      "Code"
    ],
    "tools": [
      "HTTP request",
      "Tool http request",
      "Output parser autofixing",
      "Gemini",
      "Structured output",
      "Chat",
      "Telegram trigger",
      "Gmail trigger",
      "Webhook",
      "Code",
      "Condition",
      "Merge",
      "AI agent",
      "Switch"
    ],
    "nodes": 27,
    "slug": "proxmox-ai-agent-with-n8n-and-generative-ai-integration-b6299a",
    "original": "Proxmox AI Agent with n8n and Generative AI Integration",
    "id": "NSA-207",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-switch.svg",
      "node-http-request.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "HTTP Request Tool",
        "httprequest-182e04.svg"
      ],
      [
        "Auto-fixing Output Parser",
        "fa-tools.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Lead qualification in Sheets",
    "description": "Evaluate spreadsheet leads with GPT-4 and organise the qualification results.",
    "category": "Drive & Sheets",
    "steps": [
      "Google sheets trigger",
      "Merge",
      "Google Sheets"
    ],
    "tools": [
      "Merge",
      "Google Sheets",
      "Map fields",
      "OpenAI",
      "Google sheets trigger"
    ],
    "nodes": 5,
    "slug": "qualify-new-leads-in-google-sheets-via-openai-s-gpt-4-f0db37",
    "original": "Qualify new leads in Google Sheets via OpenAI's GPT-4",
    "id": "NSA-208",
    "stepIcons": [
      "googlesheets-292b17.svg",
      "node-merge.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Google Sheets Trigger",
        "googlesheets-292b17.svg"
      ]
    ]
  },
  {
    "title": "Pipedrive reply qualification",
    "description": "Analyse replies from Pipedrive contacts to support the next sales action.",
    "category": "Integrations",
    "steps": [
      "Gmail trigger",
      "Pipedrive",
      "Code",
      "Pipedrive"
    ],
    "tools": [
      "Pipedrive",
      "Condition",
      "OpenAI",
      "Map fields",
      "Code",
      "Gmail trigger"
    ],
    "nodes": 10,
    "slug": "qualify-replies-from-pipedrive-persons-with-ai-de91bb",
    "original": "Qualify replies from Pipedrive persons with AI",
    "id": "NSA-209",
    "stepIcons": [
      "gmail-08c365.svg",
      "pipedrive-36cd23.svg",
      "node-code.svg",
      "pipedrive-36cd23.svg"
    ],
    "nodeTypes": [
      [
        "Pipedrive",
        "pipedrive-36cd23.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ]
    ]
  },
  {
    "title": "Perplexity query starter",
    "description": "Send a question to the Perplexity API from an n8n workflow.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Map fields",
      "HTTP request",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "Map fields",
      "HTTP request"
    ],
    "nodes": 4,
    "slug": "query-perplexity-ai-from-your-n8n-workflows-79f835",
    "original": "Query Perplexity AI from your n8n workflows",
    "id": "NSA-210",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-http-request.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "Context-aware document indexing",
    "description": "Split Google Drive documents into context-aware chunks and index them in Pinecone.",
    "category": "Drive & Sheets",
    "steps": [
      "Manual start",
      "Code",
      "Batch items",
      "Vector store pinecone"
    ],
    "tools": [
      "Manual start",
      "Batch items",
      "Lm chat open router",
      "Vector store pinecone",
      "Embeddings google gemini",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Google Drive",
      "Extract from file",
      "Code",
      "Split items",
      "AI agent",
      "Map fields"
    ],
    "nodes": 13,
    "slug": "rag-context-aware-chunking-google-drive-to-pinecone-via-openrouter-gemini-1f9efe",
    "original": "RAG Context-Aware Chunking Google Drive to Pinecone via OpenRouter & Gemini",
    "id": "NSA-211",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-code.svg",
      "fa-th-large.svg",
      "pinecone-411e41.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ],
      [
        "Embeddings Google Gemini",
        "google-a15256.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Market news in Outlook",
    "description": "Collect Financial Times market news and deliver a daily digest to an Outlook inbox.",
    "category": "Email",
    "steps": [
      "Schedule",
      "Html",
      "Map fields",
      "Outlook"
    ],
    "tools": [
      "Html",
      "HTTP request",
      "Schedule",
      "Gemini",
      "Map fields",
      "AI agent",
      "Outlook"
    ],
    "nodes": 7,
    "slug": "receive-daily-market-news-from-ft-com-to-your-microsoft-outlook-inbox-40a6a7",
    "original": "Receive Daily Market News from FT.com to your Microsoft outlook inbox",
    "id": "NSA-212",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-html.svg",
      "fa-pen.svg",
      "outlook-0dd583.svg"
    ],
    "nodeTypes": [
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Microsoft Outlook",
        "outlook-0dd583.svg"
      ]
    ]
  },
  {
    "title": "Recipe recommendation assistant",
    "description": "Retrieve suitable recipes using Qdrant and Mistral.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Html",
      "Merge",
      "Vector store qdrant"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Code",
      "Html",
      "Map fields",
      "Embeddings mistral cloud",
      "Document default data loader",
      "Merge",
      "Text splitter recursive character text splitter",
      "Chat",
      "Tool workflow",
      "Sub-workflow",
      "Lm chat mistral cloud",
      "Wait",
      "AI agent",
      "Vector store qdrant"
    ],
    "nodes": 24,
    "slug": "recipe-recommendations-with-qdrant-and-mistral-b3d5e1",
    "original": "Recipe Recommendations with Qdrant and Mistral",
    "id": "NSA-213",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-html.svg",
      "node-merge.svg",
      "qdrant-0b6590.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Embeddings Mistral Cloud",
        "mistral-a6b05b.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Mistral Cloud Chat Model",
        "mistral-a6b05b.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ]
    ]
  },
  {
    "title": "Rent payment reconciliation",
    "description": "Compare payment information with a local Excel workbook to help reconcile rent receipts.",
    "category": "Research & analytics",
    "steps": [
      "Local file trigger",
      "Read write file",
      "AI agent",
      "Code"
    ],
    "tools": [
      "Local file trigger",
      "Tool code",
      "Structured output",
      "Read write file",
      "Extract from file",
      "Split items",
      "Map fields",
      "Code",
      "OpenAI",
      "AI agent"
    ],
    "nodes": 11,
    "slug": "reconcile-rent-payments-with-local-excel-spreadsheet-and-openai-f1838d",
    "original": "Reconcile Rent Payments with Local Excel Spreadsheet and OpenAI",
    "id": "NSA-214",
    "stepIcons": [
      "node-local-file-trigger.svg",
      "node-read-write-files-from-disk.svg",
      "node-ai-agent.svg",
      "node-code.svg"
    ],
    "nodeTypes": [
      [
        "Local File Trigger",
        "node-local-file-trigger.svg"
      ],
      [
        "Code Tool",
        "fa-code.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Read/Write Files from Disk",
        "node-read-write-files-from-disk.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Reddit digest",
    "description": "Collect Reddit material and use AI to prepare a digest.",
    "category": "Social media",
    "steps": [
      "Manual start",
      "Condition",
      "Condition",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "Reddit",
      "Map fields",
      "Condition",
      "Merge",
      "OpenAI"
    ],
    "nodes": 11,
    "slug": "reddit-ai-digest-199216",
    "original": "Reddit AI digest",
    "id": "NSA-215",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-if.svg",
      "node-if.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Reddit",
        "reddit-003109.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "CSV personal information removal",
    "description": "Identify and remove personal information from CSV data with an OpenAI processing step.",
    "category": "Documents",
    "steps": [
      "Google drive trigger",
      "Split items",
      "Code",
      "Google Drive"
    ],
    "tools": [
      "Google drive trigger",
      "Google Drive",
      "Extract from file",
      "OpenAI",
      "Merge",
      "Split items",
      "Code"
    ],
    "nodes": 9,
    "slug": "remove-personally-identifiable-information-pii-from-csv-files-with-openai-297999",
    "original": "Remove Personally Identifiable Information (PII) from CSV Files with OpenAI",
    "id": "NSA-216",
    "stepIcons": [
      "googledrive-f12f3a.svg",
      "node-split-out.svg",
      "node-code.svg",
      "googledrive-f12f3a.svg"
    ],
    "nodeTypes": [
      [
        "Google Drive Trigger",
        "googledrive-f12f3a.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ]
    ]
  },
  {
    "title": "WhatsApp response assistant",
    "description": "Generate replies to incoming WhatsApp messages using an AI workflow.",
    "category": "WhatsApp",
    "steps": [
      "Whats app trigger",
      "Switch",
      "Map fields",
      "Whats app"
    ],
    "tools": [
      "Whats app trigger",
      "Whats app",
      "HTTP request",
      "Memory buffer window",
      "Map fields",
      "Split items",
      "Tool wikipedia",
      "Switch",
      "Wait",
      "AI chain",
      "Gemini",
      "AI agent"
    ],
    "nodes": 24,
    "slug": "respond-to-whatsapp-messages-with-ai-like-a-pro-502b08",
    "original": "Respond to WhatsApp Messages with AI Like a Pro!",
    "id": "NSA-217",
    "stepIcons": [
      "whatsapp-c0ae11.svg",
      "node-switch.svg",
      "fa-pen.svg",
      "whatsapp-c0ae11.svg"
    ],
    "nodeTypes": [
      [
        "WhatsApp Trigger",
        "whatsapp-c0ae11.svg"
      ],
      [
        "WhatsApp Business Cloud",
        "whatsapp-c0ae11.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "News monitoring without RSS",
    "description": "Collect articles directly from a news site, summarise them and save the results in NocoDB.",
    "category": "Research & analytics",
    "steps": [
      "Schedule",
      "Item lists",
      "Merge",
      "Merge"
    ],
    "tools": [
      "Html",
      "OpenAI",
      "Map fields",
      "Merge",
      "Code",
      "HTTP request",
      "Schedule",
      "Noco db",
      "Item lists"
    ],
    "nodes": 18,
    "slug": "scrape-and-summarize-posts-of-a-news-site-without-rss-feed-using-ai-and-sa-89112e",
    "original": "Scrape and summarize posts of a news site without RSS feed using AI and save them to a NocoDB",
    "id": "NSA-218",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "itemlists-8d17a3.svg",
      "node-merge.svg",
      "node-merge.svg"
    ],
    "nodeTypes": [
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "NocoDB",
        "nocodb-8d6e92.svg"
      ],
      [
        "Item Lists",
        "itemlists-8d17a3.svg"
      ]
    ]
  },
  {
    "title": "Web page summarisation",
    "description": "Retrieve web content and generate a concise summary of the page.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Split items",
      "HTTP request",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Html",
      "Map fields",
      "Split items",
      "Limit",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "OpenAI",
      "Merge",
      "Chain summarization"
    ],
    "nodes": 13,
    "slug": "scrape-and-summarize-webpages-with-ai-fbdd3f",
    "original": "Scrape and summarize webpages with AI",
    "id": "NSA-219",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-split-out.svg",
      "node-http-request.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ]
    ]
  },
  {
    "title": "Trustpilot review sentiment",
    "description": "Collect Trustpilot reviews and analyse customer sentiment with DeepSeek and OpenAI.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Split items",
      "HTTP request",
      "Google Sheets"
    ],
    "tools": [
      "Split items",
      "Extract fields",
      "Condition",
      "Manual start",
      "Limit",
      "Map fields",
      "HTTP request",
      "Html",
      "Google Sheets",
      "Sentiment analysis",
      "OpenAI"
    ],
    "nodes": 16,
    "slug": "scrape-trustpilot-reviews-with-deepseek-analyze-sentiment-with-openai-c33f5f",
    "original": "Scrape Trustpilot Reviews with DeepSeek, Analyze Sentiment with OpenAI",
    "id": "NSA-220",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-split-out.svg",
      "node-http-request.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Sentiment Analysis",
        "node-sentiment-analysis.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "Applicant review in Sheets",
    "description": "Process applications, notify the HR team and record the results in Google Sheets.",
    "category": "Drive & Sheets",
    "steps": [
      "Form",
      "Extract from file",
      "Google Sheets",
      "Gmail"
    ],
    "tools": [
      "Gemini",
      "Gmail",
      "AI chain",
      "Extract from file",
      "Form",
      "Google Sheets"
    ],
    "nodes": 7,
    "slug": "screen-applicants-with-ai-notify-hr-and-save-them-in-a-google-sheet-e6455a",
    "original": "Screen Applicants With AI, notify HR and save them in a Google Sheet",
    "id": "NSA-221",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-extract-from-file.svg",
      "googlesheets-292b17.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ]
    ]
  },
  {
    "title": "Email responses with a Sheets log",
    "description": "Generate a reply with ChatGPT and save the response to a Google Sheet.",
    "category": "Email",
    "steps": [
      "Gmail trigger",
      "Code",
      "Condition",
      "Google Sheets"
    ],
    "tools": [
      "OpenAI",
      "Gmail trigger",
      "Condition",
      "Map fields",
      "Gmail",
      "Crypto",
      "Html",
      "Code",
      "Finish",
      "Google Sheets",
      "Webhook",
      "Respond",
      "Switch"
    ],
    "nodes": 40,
    "slug": "send-a-chatgpt-email-reply-and-save-responses-to-google-sheets-1a4a1f",
    "original": "Send a ChatGPT email reply and save responses to Google Sheets",
    "id": "NSA-222",
    "stepIcons": [
      "gmail-08c365.svg",
      "node-code.svg",
      "node-if.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Crypto",
        "fa-key.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Daily Telegram recipe",
    "description": "Choose a recipe and deliver it to Telegram on a daily schedule.",
    "category": "Telegram",
    "steps": [
      "Cron",
      "Airtable",
      "HTTP request",
      "Telegram"
    ],
    "tools": [
      "Cron",
      "Airtable",
      "Map fields",
      "Telegram",
      "Condition",
      "HTTP request",
      "Telegram trigger"
    ],
    "nodes": 15,
    "slug": "send-a-random-recipe-once-a-day-to-telegram-b492bb",
    "original": "Send a random recipe once a day to Telegram",
    "id": "NSA-223",
    "stepIcons": [
      "fa-clock.svg",
      "airtable-7eb7cb.svg",
      "node-http-request.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Cron",
        "fa-clock.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ]
    ]
  },
  {
    "title": "Translated comic delivery",
    "description": "Translate daily Calvin and Hobbes comic material for delivery to a Discord channel.",
    "category": "Discord",
    "steps": [
      "Schedule",
      "HTTP request",
      "Extract fields",
      "Discord"
    ],
    "tools": [
      "Schedule",
      "OpenAI",
      "Map fields",
      "Discord",
      "Extract fields",
      "HTTP request"
    ],
    "nodes": 7,
    "slug": "send-daily-translated-calvin-and-hobbes-comics-to-discord-1d5ac1",
    "original": "Send daily translated Calvin and Hobbes Comics to Discord",
    "id": "NSA-224",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-http-request.svg",
      "node-information-extractor.svg",
      "discord-706e46.svg"
    ],
    "nodeTypes": [
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Discord",
        "discord-706e46.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "Google Analytics insights to Baserow",
    "description": "Analyse Google Analytics data with AI and store the results in Baserow.",
    "category": "Research & analytics",
    "steps": [
      "Schedule",
      "Google analytics",
      "Google analytics",
      "Baserow"
    ],
    "tools": [
      "Schedule",
      "Manual start",
      "Google analytics",
      "Code",
      "HTTP request",
      "Baserow"
    ],
    "nodes": 18,
    "slug": "send-google-analytics-data-to-ai-to-analyze-then-save-results-in-baserow-587efe",
    "original": "Send Google analytics data to AI to analyze then save results in Baserow",
    "id": "NSA-225",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "analytics-b519b2.svg",
      "analytics-b519b2.svg",
      "baserow-d3e82e.svg"
    ],
    "nodeTypes": [
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Analytics",
        "analytics-b519b2.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "Baserow",
        "baserow-d3e82e.svg"
      ]
    ]
  },
  {
    "title": "Gmail PDF filing",
    "description": "Identify relevant PDF attachments in Gmail and file them in Google Drive.",
    "category": "Email",
    "steps": [
      "Gmail trigger",
      "Code",
      "Merge",
      "Google Drive"
    ],
    "tools": [
      "Read pdf",
      "Map fields",
      "Condition",
      "Finish",
      "Code",
      "OpenAI",
      "Merge",
      "Google Drive",
      "Gmail trigger"
    ],
    "nodes": 16,
    "slug": "send-specific-pdf-attachments-from-gmail-to-google-drive-using-openai-9a6e95",
    "original": "Send specific PDF attachments from Gmail to Google Drive using OpenAI",
    "id": "NSA-226",
    "stepIcons": [
      "gmail-08c365.svg",
      "node-code.svg",
      "node-merge.svg",
      "googledrive-f12f3a.svg"
    ],
    "nodeTypes": [
      [
        "Read PDF",
        "fa-file-pdf.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ]
    ]
  },
  {
    "title": "Support sentiment in Linear and Slack",
    "description": "Track sentiment across support issues and share the findings with the team.",
    "category": "Slack",
    "steps": [
      "Schedule",
      "Split items",
      "Batch items",
      "Airtable"
    ],
    "tools": [
      "Split items",
      "OpenAI",
      "Map fields",
      "Extract fields",
      "Batch items",
      "Airtable",
      "Airtable trigger",
      "Switch",
      "Graphql",
      "Schedule",
      "Remove duplicates",
      "Slack"
    ],
    "nodes": 14,
    "slug": "sentiment-analysis-tracking-on-support-issues-with-linear-and-slack-b6e8fb",
    "original": "Sentiment Analysis Tracking on Support Issues with Linear and Slack",
    "id": "NSA-227",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "node-split-out.svg",
      "fa-th-large.svg",
      "airtable-7eb7cb.svg"
    ],
    "nodeTypes": [
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Airtable Trigger",
        "airtable-7eb7cb.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "GraphQL",
        "graphql-0f907c.png"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Remove Duplicates",
        "node-remove-duplicates.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ]
    ]
  },
  {
    "title": "YouTube summaries in Discord",
    "description": "Summarise YouTube videos and share the results in a Discord channel.",
    "category": "Discord",
    "steps": [
      "Rss feed read trigger",
      "Map fields",
      "Extract from file",
      "Discord"
    ],
    "tools": [
      "Rss feed read trigger",
      "HTTP request",
      "Extract from file",
      "OpenAI",
      "Discord",
      "Map fields"
    ],
    "nodes": 7,
    "slug": "share-youtube-videos-with-ai-summaries-on-discord-239cad",
    "original": "Share YouTube Videos with AI Summaries on Discord",
    "id": "NSA-228",
    "stepIcons": [
      "node-rss-feed-trigger.svg",
      "fa-pen.svg",
      "node-extract-from-file.svg",
      "discord-706e46.svg"
    ],
    "nodeTypes": [
      [
        "RSS Feed Trigger",
        "node-rss-feed-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Discord",
        "discord-706e46.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Siri voice assistant",
    "description": "Use Apple Shortcuts to send a spoken request from Siri to an n8n agent.",
    "category": "Integrations",
    "steps": [
      "Webhook",
      "AI agent",
      "Respond"
    ],
    "tools": [
      "OpenAI",
      "Respond",
      "AI agent",
      "Webhook"
    ],
    "nodes": 4,
    "slug": "siri-ai-agent-apple-shortcuts-powered-voice-template-cfcb8f",
    "original": "Siri AI Agent Apple Shortcuts powered voice template",
    "id": "NSA-229",
    "stepIcons": [
      "node-webhook.svg",
      "node-ai-agent.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ]
    ]
  },
  {
    "title": "Slack command assistant",
    "description": "Handle Slack slash commands with a conversational AI workflow.",
    "category": "Slack",
    "steps": [
      "Webhook",
      "Switch",
      "AI chain",
      "Slack"
    ],
    "tools": [
      "Webhook",
      "Switch",
      "AI chain",
      "OpenAI",
      "Slack"
    ],
    "nodes": 5,
    "slug": "slack-slash-commands-ai-chat-bot-6abc2f",
    "original": "Slack slash commands AI Chat Bot",
    "id": "NSA-230",
    "stepIcons": [
      "node-webhook.svg",
      "node-switch.svg",
      "node-basic-llm-chain.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ]
    ]
  },
  {
    "title": "Social insights to email",
    "description": "Analyse social media material and use the results to generate email content.",
    "category": "Social media",
    "steps": [
      "Google sheets trigger",
      "HTTP request",
      "Code",
      "Google Sheets"
    ],
    "tools": [
      "Map fields",
      "HTTP request",
      "Code",
      "OpenAI",
      "Structured output",
      "AI chain",
      "Email send",
      "Google sheets trigger",
      "Google Sheets",
      "Condition"
    ],
    "nodes": 13,
    "slug": "social-media-analysis-and-automated-email-generation-b789b9",
    "original": "Social Media Analysis and Automated Email Generation",
    "id": "NSA-231",
    "stepIcons": [
      "googlesheets-292b17.svg",
      "node-http-request.svg",
      "node-code.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Google Sheets Trigger",
        "googlesheets-292b17.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "Bannerbear social graphics",
    "description": "Generate social media banners using Bannerbear templates.",
    "category": "Social media",
    "steps": [
      "Form",
      "OpenAI",
      "Bannerbear",
      "Discord"
    ],
    "tools": [
      "Form",
      "HTTP request",
      "Bannerbear",
      "Map fields",
      "Discord",
      "OpenAI"
    ],
    "nodes": 7,
    "slug": "speed-up-social-media-banners-with-bannerbear-com-3572d1",
    "original": "Speed Up Social Media Banners With BannerBear.com",
    "id": "NSA-232",
    "stepIcons": [
      "node-form-trigger.svg",
      "openai-96e911.svg",
      "bannerbear-560ea6.png",
      "discord-706e46.svg"
    ],
    "nodeTypes": [
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Bannerbear",
        "bannerbear-560ea6.png"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Discord",
        "discord-706e46.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Workplace feedback pattern review",
    "description": "Analyse workplace text for potential patterns of discrimination that warrant human review.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "HTTP request",
      "Merge",
      "Quick chart"
    ],
    "tools": [
      "Manual start",
      "OpenAI",
      "Merge",
      "Map fields",
      "HTTP request",
      "Html",
      "Extract fields",
      "Code",
      "Quick chart",
      "AI chain"
    ],
    "nodes": 26,
    "slug": "spot-workplace-discrimination-patterns-with-ai-7c3307",
    "original": "Spot Workplace Discrimination Patterns with AI",
    "id": "NSA-233",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "node-merge.svg",
      "quickchart-023266.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "HTML",
        "node-html.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "QuickChart",
        "quickchart-023266.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Notion vector storage in Supabase",
    "description": "Generate embeddings from Notion pages with OpenAI and store the vectors in Supabase.",
    "category": "Notion",
    "steps": [
      "Notion trigger",
      "Notion",
      "Summarize",
      "Vector store supabase"
    ],
    "tools": [
      "Embeddings open ai",
      "Text splitter token splitter",
      "Notion trigger",
      "Notion",
      "Filter",
      "Summarize",
      "Document default data loader",
      "Vector store supabase"
    ],
    "nodes": 8,
    "slug": "store-notion-s-pages-as-vector-documents-into-supabase-with-openai-83e4b2",
    "original": "Store Notion's Pages as Vector Documents into Supabase with OpenAI",
    "id": "NSA-234",
    "stepIcons": [
      "notion-026cad.svg",
      "notion-026cad.svg",
      "node-summarize.svg",
      "supabase-04d9c7.svg"
    ],
    "nodeTypes": [
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "Notion Trigger",
        "notion-026cad.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Summarize",
        "node-summarize.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Supabase Vector Store",
        "supabase-04d9c7.svg"
      ]
    ]
  },
  {
    "title": "Meeting time suggestions",
    "description": "Use calendar availability to suggest meeting slots in response to an enquiry.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Filter",
      "Map fields",
      "Map fields"
    ],
    "tools": [
      "Gmail trigger",
      "OpenAI",
      "Tool workflow",
      "Google calendar",
      "Sub-workflow",
      "Item lists",
      "Map fields",
      "Filter",
      "Condition",
      "AI chain",
      "Structured output",
      "Gmail",
      "AI agent"
    ],
    "nodes": 17,
    "slug": "suggest-meeting-slots-using-ai-1bb654",
    "original": "Suggest meeting slots using AI",
    "id": "NSA-235",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-filter.svg",
      "fa-pen.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Google Calendar",
        "googlecalendar-871b9e.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Item Lists",
        "itemlists-8d17a3.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Form feedback summaries",
    "description": "Summarise form responses stored in Google Sheets using GPT-4.",
    "category": "Drive & Sheets",
    "steps": [
      "Manual start",
      "Aggregate",
      "OpenAI",
      "Gmail"
    ],
    "tools": [
      "Manual start",
      "Google Sheets",
      "Aggregate",
      "OpenAI",
      "Markdown",
      "Gmail"
    ],
    "nodes": 6,
    "slug": "summarize-google-sheets-form-feedback-via-openai-s-gpt-4-db38a6",
    "original": "Summarize Google Sheets form feedback via OpenAI's GPT-4",
    "id": "NSA-236",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-aggregate.svg",
      "openai-96e911.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ]
    ]
  },
  {
    "title": "SERPBear search performance",
    "description": "Summarise SERPBear data using OpenRouter and save the findings in Baserow.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "HTTP request",
      "OpenRouter Chat Model",
      "Baserow"
    ],
    "tools": [
      "Manual start",
      "Schedule",
      "HTTP request",
      "Code",
      "Baserow"
    ],
    "nodes": 6,
    "slug": "summarize-serpbear-data-with-ai-via-openrouter-and-save-it-to-baserow-0c5005",
    "original": "Summarize SERPBear data with AI (via Openrouter) and save it to Baserow",
    "id": "NSA-237",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "openrouter-13afd0.svg",
      "baserow-d3e82e.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "Baserow",
        "baserow-d3e82e.svg"
      ]
    ]
  },
  {
    "title": "Drive document summaries",
    "description": "Summarise newly added Drive documents and log each summary in Google Sheets.",
    "category": "Drive & Sheets",
    "steps": [
      "Google drive trigger",
      "Google docs",
      "OpenAI",
      "Google Sheets"
    ],
    "tools": [
      "Google docs",
      "Tool wikipedia",
      "Tool calculator",
      "Google Sheets",
      "Google drive trigger",
      "OpenAI"
    ],
    "nodes": 6,
    "slug": "summarize-the-new-documents-from-google-drive-and-save-summary-in-google-s-3bc873",
    "original": "Summarize the New Documents from Google Drive and Save Summary in Google Sheet",
    "id": "NSA-238",
    "stepIcons": [
      "googledrive-f12f3a.svg",
      "googledocs-a96e00.svg",
      "openai-96e911.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Google Docs",
        "googledocs-a96e00.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ],
      [
        "Calculator",
        "node-calculator.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Google Drive Trigger",
        "googledrive-f12f3a.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Umami analytics digest",
    "description": "Summarise Umami analytics through OpenRouter and record the results in Baserow.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "OpenRouter Chat Model",
      "HTTP request",
      "Baserow"
    ],
    "tools": [
      "Manual start",
      "Schedule",
      "HTTP request",
      "Code",
      "Baserow"
    ],
    "nodes": 11,
    "slug": "summarize-umami-data-with-ai-via-openrouter-and-save-it-to-baserow-1c5b8b",
    "original": "Summarize Umami data with AI (via Openrouter) and save it to Baserow",
    "id": "NSA-239",
    "stepIcons": [
      "node-manual-trigger.svg",
      "openrouter-13afd0.svg",
      "node-http-request.svg",
      "baserow-d3e82e.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "Baserow",
        "baserow-d3e82e.svg"
      ]
    ]
  },
  {
    "title": "Email digest for LINE",
    "description": "Summarise email messages with OpenRouter and deliver the digest through LINE.",
    "category": "Email",
    "steps": [
      "Email read imap",
      "OpenRouter Chat Model"
    ],
    "tools": [
      "Email read imap",
      "HTTP request"
    ],
    "nodes": 3,
    "slug": "summarize-your-emails-with-ai-via-openrouter-and-send-to-line-messenger-fe5164",
    "original": "Summarize your emails with AI (via Openrouter) and send to Line messenger",
    "id": "NSA-240",
    "stepIcons": [
      "fa-inbox.svg",
      "openrouter-13afd0.svg"
    ],
    "nodeTypes": [
      [
        "Email Trigger (IMAP)",
        "fa-inbox.svg"
      ],
      [
        "OpenRouter Chat Model",
        "openrouter-13afd0.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "YouTube transcript summaries",
    "description": "Extract the main points of a YouTube video from its transcript.",
    "category": "AI assistants",
    "steps": [
      "Form",
      "HTTP request",
      "Chain summarization",
      "Finish"
    ],
    "tools": [
      "HTTP request",
      "Finish",
      "Chain summarization",
      "Form",
      "OpenAI"
    ],
    "nodes": 5,
    "slug": "summarize-youtube-videos-from-transcript-096b09",
    "original": "Summarize YouTube Videos from Transcript",
    "id": "NSA-241",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-http-request.svg",
      "node-summarization-chain.svg",
      "node-no-operation.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Summarization Chain",
        "node-summarization-chain.svg"
      ],
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "Supabase record operations",
    "description": "Explore record insertion, upserts and retrieval in a Supabase workflow.",
    "category": "Databases",
    "steps": [
      "Chat",
      "Chain retrieval qa",
      "Map fields"
    ],
    "tools": [
      "Google Drive",
      "Document default data loader",
      "Chain retrieval qa",
      "OpenAI",
      "Retriever vector store",
      "Text splitter recursive character text splitter",
      "Map fields",
      "Chat",
      "Vector store supabase",
      "Embeddings open ai",
      "Supabase"
    ],
    "nodes": 16,
    "slug": "supabase-insertion-upsertion-retrieval-5f1fcf",
    "original": "Supabase Insertion & Upsertion & Retrieval",
    "id": "NSA-242",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-question-and-answer-chain.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Vector Store Retriever",
        "node-vector-store-retriever.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Supabase Vector Store",
        "supabase-04d9c7.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Supabase",
        "supabase-04d9c7.svg"
      ]
    ]
  },
  {
    "title": "Survey insight extraction",
    "description": "Process survey responses with Python and Qdrant and extract structured findings.",
    "category": "Research & analytics",
    "steps": [
      "Sub-workflow",
      "Split items",
      "Split items",
      "Google Sheets"
    ],
    "tools": [
      "Embeddings open ai",
      "Document default data loader",
      "Map fields",
      "Text splitter recursive character text splitter",
      "Google Sheets",
      "Split items",
      "HTTP request",
      "OpenAI",
      "Batch items",
      "Run workflow",
      "Sub-workflow",
      "Condition",
      "Manual start",
      "Filter",
      "Code",
      "Vector store qdrant",
      "Extract fields"
    ],
    "nodes": 30,
    "slug": "survey-insights-with-qdrant-python-and-information-extractor-d77dbd",
    "original": "Survey Insights with Qdrant, Python and Information Extractor",
    "id": "NSA-243",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-split-out.svg",
      "node-split-out.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Qdrant Vector Store",
        "qdrant-0b6590.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ]
    ]
  },
  {
    "title": "SQLite chat assistant",
    "description": "Use a LangChain agent to query a SQLite database through conversation.",
    "category": "Databases",
    "steps": [
      "Manual start",
      "HTTP request",
      "Compression",
      "Read write file"
    ],
    "tools": [
      "Memory buffer window",
      "OpenAI",
      "Manual start",
      "HTTP request",
      "Compression",
      "Read write file",
      "Map fields",
      "AI agent",
      "Chat"
    ],
    "nodes": 10,
    "slug": "talk-to-your-sqlite-database-with-a-langchain-ai-agent-e28ed9",
    "original": "Talk to your SQLite database with a LangChain AI Agent",
    "id": "NSA-244",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg",
      "node-compression.svg",
      "node-read-write-files-from-disk.svg"
    ],
    "nodeTypes": [
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Compression",
        "node-compression.svg"
      ],
      [
        "Read/Write Files from Disk",
        "node-read-write-files-from-disk.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ]
    ]
  },
  {
    "title": "Telegram voice and text assistant",
    "description": "Receive spoken or written Telegram messages and pass them to an AI assistant.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Switch",
      "AI agent",
      "Telegram"
    ],
    "tools": [
      "OpenAI",
      "Memory buffer window",
      "Telegram",
      "Telegram trigger",
      "Map fields",
      "AI agent",
      "Switch"
    ],
    "nodes": 12,
    "slug": "telegram-ai-bot-assistant-ready-made-template-for-voice-text-messages-ddc3ee",
    "original": "Telegram AI bot assistant ready-made template for voice & text messages",
    "id": "NSA-245",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-switch.svg",
      "node-ai-agent.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "NeurochainAI Telegram assistant",
    "description": "Connect Telegram to NeurochainAI for text and image requests.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Code",
      "Code",
      "Telegram"
    ],
    "tools": [
      "Telegram trigger",
      "Code",
      "HTTP request",
      "Telegram",
      "Switch"
    ],
    "nodes": 20,
    "slug": "telegram-ai-bot-neurochainai-text-image-neurochainai-basic-api-integration-f2b995",
    "original": "Telegram AI Bot NeurochainAI Text & Image - NeurochainAI Basic API Integration",
    "id": "NSA-246",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-code.svg",
      "node-code.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Telegram LangChain bot",
    "description": "Process Telegram messages through an agent built from LangChain nodes.",
    "category": "Telegram",
    "steps": [
      "Sub-workflow",
      "OpenAI",
      "Telegram",
      "Map fields"
    ],
    "tools": [
      "OpenAI",
      "Memory buffer window",
      "Telegram",
      "Sub-workflow",
      "Telegram trigger",
      "Map fields",
      "Tool workflow",
      "HTTP request",
      "AI agent"
    ],
    "nodes": 11,
    "slug": "telegram-ai-bot-with-langchain-nodes-16eb6d",
    "original": "Telegram AI bot with LangChain nodes",
    "id": "NSA-247",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "openai-96e911.svg",
      "telegram-20080e.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Telegram chatbot starter",
    "description": "Receive a Telegram message, process it and return a chat response.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Merge",
      "Switch",
      "Telegram"
    ],
    "tools": [
      "Telegram trigger",
      "Switch",
      "Map fields",
      "OpenAI",
      "Telegram",
      "Merge"
    ],
    "nodes": 12,
    "slug": "telegram-ai-chatbot-712b4f",
    "original": "Telegram AI Chatbot",
    "id": "NSA-248",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-merge.svg",
      "node-switch.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ]
    ]
  },
  {
    "title": "Telegram chat with Supabase memory",
    "description": "Store conversation memory in Supabase for an OpenAI-powered Telegram assistant.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Condition",
      "Merge",
      "Telegram"
    ],
    "tools": [
      "Telegram trigger",
      "HTTP request",
      "Supabase",
      "Merge",
      "Telegram",
      "Condition"
    ],
    "nodes": 10,
    "slug": "telegram-bot-with-supabase-memory-and-openai-assistant-integration-be4430",
    "original": "Telegram Bot with Supabase memory and OpenAI assistant integration",
    "id": "NSA-249",
    "stepIcons": [
      "telegram-20080e.svg",
      "node-if.svg",
      "node-merge.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Supabase",
        "supabase-04d9c7.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "If",
        "node-if.svg"
      ]
    ]
  },
  {
    "title": "PDF chat in Telegram",
    "description": "Ask questions about a PDF within a Telegram conversation.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Telegram",
      "Limit",
      "Stop and error"
    ],
    "tools": [
      "Telegram trigger",
      "Embeddings open ai",
      "Document default data loader",
      "Text splitter recursive character text splitter",
      "Stop and error",
      "Chain retrieval qa",
      "Retriever vector store",
      "Vector store pinecone",
      "Lm chat groq",
      "Condition",
      "Code",
      "Telegram",
      "Limit"
    ],
    "nodes": 18,
    "slug": "telegram-chat-with-pdf-eb5eea",
    "original": "Telegram chat with PDF",
    "id": "NSA-250",
    "stepIcons": [
      "telegram-20080e.svg",
      "telegram-20080e.svg",
      "node-limit.svg",
      "node-stop-and-error.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Recursive Character Text Splitter",
        "node-recursive-character-text-splitter.svg"
      ],
      [
        "Stop and Error",
        "node-stop-and-error.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "Vector Store Retriever",
        "node-vector-store-retriever.svg"
      ],
      [
        "Pinecone Vector Store",
        "pinecone-411e41.svg"
      ],
      [
        "Groq Chat Model",
        "groq-5e98cc.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ]
    ]
  },
  {
    "title": "Multimodal Telegram messaging",
    "description": "Handle text, audio and images through separate processing paths in a Telegram assistant.",
    "category": "Telegram",
    "steps": [
      "Webhook",
      "Switch",
      "Extract from file",
      "Telegram"
    ],
    "tools": [
      "Condition",
      "Telegram",
      "Webhook",
      "HTTP request",
      "Map fields",
      "OpenAI",
      "Convert to file",
      "Extract from file",
      "Text classifier",
      "Switch"
    ],
    "nodes": 29,
    "slug": "telegram-messaging-agent-for-text-audio-images-5b815e",
    "original": "Telegram Messaging Agent for Text Audio Images",
    "id": "NSA-251",
    "stepIcons": [
      "node-webhook.svg",
      "node-switch.svg",
      "node-extract-from-file.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "If",
        "node-if.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ]
    ]
  },
  {
    "title": "Spotify controls in Telegram",
    "description": "Interpret a Telegram music request with OpenAI and send the action to Spotify.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Spotify",
      "Condition",
      "Map fields"
    ],
    "tools": [
      "Telegram trigger",
      "OpenAI",
      "Spotify",
      "Merge",
      "Condition",
      "Map fields",
      "Telegram"
    ],
    "nodes": 13,
    "slug": "telegram-to-spotify-with-openai-81b721",
    "original": "Telegram to Spotify with OpenAI",
    "id": "NSA-252",
    "stepIcons": [
      "telegram-20080e.svg",
      "spotify-12bf96.svg",
      "node-if.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Spotify",
        "spotify-12bf96.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ]
    ]
  },
  {
    "title": "Text processing with Apple Shortcuts",
    "description": "Send text from an Apple Shortcut to an n8n processing workflow.",
    "category": "Integrations",
    "steps": [
      "Webhook",
      "Switch",
      "OpenAI",
      "Respond"
    ],
    "tools": [
      "Switch",
      "Respond",
      "Webhook",
      "OpenAI"
    ],
    "nodes": 8,
    "slug": "text-automations-using-apple-shortcuts-f9b7d0",
    "original": "Text automations using Apple Shortcuts",
    "id": "NSA-253",
    "stepIcons": [
      "node-webhook.svg",
      "node-switch.svg",
      "openai-96e911.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Audio summaries to Notion",
    "description": "Transcribe audio files, summarise the content with GPT-4 and store the result in Notion.",
    "category": "Documents",
    "steps": [
      "Google drive trigger",
      "Google Drive",
      "OpenAI",
      "Notion"
    ],
    "tools": [
      "Google drive trigger",
      "Google Drive",
      "Notion",
      "OpenAI"
    ],
    "nodes": 5,
    "slug": "transcribe-audio-files-summarize-with-gpt-4-and-store-in-notion-4fec32",
    "original": "Transcribe Audio Files, Summarize with GPT-4, and Store in Notion",
    "id": "NSA-254",
    "stepIcons": [
      "googledrive-f12f3a.svg",
      "googledrive-f12f3a.svg",
      "openai-96e911.svg",
      "notion-026cad.svg"
    ],
    "nodeTypes": [
      [
        "Google Drive Trigger",
        "googledrive-f12f3a.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Bank statements to Markdown",
    "description": "Read a statement with Gemini Vision and convert its contents to Markdown.",
    "category": "Documents",
    "steps": [
      "Manual start",
      "Compression",
      "Edit image",
      "Extract fields"
    ],
    "tools": [
      "Manual start",
      "Gemini",
      "Sort",
      "Google Drive",
      "HTTP request",
      "Compression",
      "Code",
      "Edit image",
      "Aggregate",
      "Extract fields",
      "AI chain"
    ],
    "nodes": 12,
    "slug": "transcribing-bank-statements-to-markdown-using-gemini-vision-ai-6f2999",
    "original": "Transcribing Bank Statements To Markdown Using Gemini Vision AI",
    "id": "NSA-255",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-compression.svg",
      "node-edit-image.svg",
      "node-information-extractor.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Sort",
        "node-sort.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Compression",
        "node-compression.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Edit Image",
        "node-edit-image.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "Brick-style image transformation",
    "description": "Receive an image in LINE and use DALL·E to produce a brick-style interpretation.",
    "category": "AI assistants",
    "steps": [
      "Webhook",
      "HTTP request",
      "OpenAI",
      "HTTP request"
    ],
    "tools": [
      "Webhook",
      "HTTP request",
      "OpenAI"
    ],
    "nodes": 5,
    "slug": "transform-image-to-lego-style-using-line-and-dall-e-97c08e",
    "original": "Transform Image to Lego Style Using Line and Dall-E",
    "id": "NSA-256",
    "stepIcons": [
      "node-webhook.svg",
      "node-http-request.svg",
      "openai-96e911.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Webhook",
        "node-webhook.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Audio translation",
    "description": "Process spoken audio through an AI translation workflow.",
    "category": "AI assistants",
    "steps": [
      "Manual start",
      "Map fields",
      "AI chain",
      "HTTP request"
    ],
    "tools": [
      "OpenAI",
      "Manual start",
      "HTTP request",
      "Map fields",
      "AI chain"
    ],
    "nodes": 7,
    "slug": "translate-audio-using-ai-21ea6f",
    "original": "Translate audio using AI",
    "id": "NSA-257",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-basic-llm-chain.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Telegram voice translation",
    "description": "Transcribe and translate a voice message received through Telegram.",
    "category": "Telegram",
    "steps": [
      "Telegram trigger",
      "Telegram",
      "AI chain",
      "Telegram"
    ],
    "tools": [
      "Telegram trigger",
      "Telegram",
      "OpenAI",
      "Map fields",
      "AI chain"
    ],
    "nodes": 10,
    "slug": "translate-telegram-audio-messages-with-ai-55-supported-languages-dd5115",
    "original": "Translate Telegram audio messages with AI (55 supported languages)",
    "id": "NSA-258",
    "stepIcons": [
      "telegram-20080e.svg",
      "telegram-20080e.svg",
      "node-basic-llm-chain.svg",
      "telegram-20080e.svg"
    ],
    "nodeTypes": [
      [
        "Telegram Trigger",
        "telegram-20080e.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ]
    ]
  },
  {
    "title": "Email to Notion tasks",
    "description": "Turn Gmail messages into Notion tasks using Airtable and Softr in a multi-user workflow.",
    "category": "Notion",
    "steps": [
      "Gmail trigger",
      "Map fields",
      "Code",
      "Gmail"
    ],
    "tools": [
      "OpenAI",
      "Tool calculator",
      "Structured output",
      "Gmail",
      "Filter",
      "Map fields",
      "Airtable",
      "HTTP request",
      "Gmail trigger",
      "Manual start",
      "Finish",
      "Code",
      "AI agent"
    ],
    "nodes": 25,
    "slug": "turn-emails-into-ai-enhanced-tasks-in-notion-multi-user-support-with-gmail-afa2b0",
    "original": "Turn Emails into AI-Enhanced Tasks in Notion (Multi-User Support) with Gmail, Airtable and Softr",
    "id": "NSA-259",
    "stepIcons": [
      "gmail-08c365.svg",
      "fa-pen.svg",
      "node-code.svg",
      "gmail-08c365.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Calculator",
        "node-calculator.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Gmail Trigger",
        "gmail-08c365.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Virtual social media persona",
    "description": "Generate content for a configured AI persona on Twitter.",
    "category": "Social media",
    "steps": [
      "Schedule",
      "Map fields",
      "Condition",
      "Twitter"
    ],
    "tools": [
      "Twitter",
      "Schedule",
      "Manual start",
      "Condition",
      "OpenAI",
      "Map fields"
    ],
    "nodes": 6,
    "slug": "twitter-virtual-ai-influencer-3efe95",
    "original": "Twitter Virtual AI Influencer",
    "id": "NSA-260",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "fa-pen.svg",
      "node-if.svg",
      "x-51f39b.svg"
    ],
    "nodeTypes": [
      [
        "X (Formerly Twitter)",
        "x-51f39b.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Profile banner updates via HTTP",
    "description": "Use an HTTP request workflow to update a Twitter profile banner.",
    "category": "Social media",
    "steps": [
      "Manual start",
      "HTTP request"
    ],
    "tools": [
      "Manual start",
      "Start",
      "HTTP request"
    ],
    "nodes": 4,
    "slug": "update-twitter-banner-using-http-request-0ae09d",
    "original": "Update Twitter banner using HTTP request",
    "id": "NSA-261",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Start",
        "fa-play.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "X (Formerly Twitter)",
        "x-51f39b.svg"
      ]
    ]
  },
  {
    "title": "Drive media to Instagram and TikTok",
    "description": "Use files in Google Drive as the source for social media uploads.",
    "category": "Drive & Sheets",
    "steps": [
      "Google drive trigger",
      "Write binary file",
      "OpenAI",
      "HTTP request"
    ],
    "tools": [
      "Google drive trigger",
      "Google Drive",
      "Error trigger",
      "Telegram",
      "Condition",
      "OpenAI",
      "Write binary file",
      "Read binary file",
      "HTTP request"
    ],
    "nodes": 12,
    "slug": "upload-to-instagram-and-tiktok-from-google-drive-4cd615",
    "original": "Upload to Instagram and TikTok from Google Drive",
    "id": "NSA-262",
    "stepIcons": [
      "googledrive-f12f3a.svg",
      "fa-file-export.svg",
      "openai-96e911.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Google Drive Trigger",
        "googledrive-f12f3a.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Error Trigger",
        "node-error-trigger.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Write Binary File",
        "fa-file-export.svg"
      ],
      [
        "Read Binary File",
        "fa-file-import.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ]
    ]
  },
  {
    "title": "Long-document vector updates",
    "description": "Break large Notion documents into parts for indexing and updates in Supabase.",
    "category": "Notion",
    "steps": [
      "Schedule",
      "Batch items",
      "Notion",
      "Limit"
    ],
    "tools": [
      "Embeddings open ai",
      "Text splitter token splitter",
      "Batch items",
      "Chain retrieval qa",
      "Retriever vector store",
      "OpenAI",
      "Chat",
      "Schedule",
      "Limit",
      "Supabase",
      "Notion",
      "Document default data loader",
      "Finish",
      "Notion trigger",
      "Vector store supabase",
      "Summarize"
    ],
    "nodes": 19,
    "slug": "upsert-huge-documents-in-a-vector-store-with-supabase-and-notion-5962d8",
    "original": "Upsert huge documents in a vector store with Supabase and Notion",
    "id": "NSA-263",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "fa-th-large.svg",
      "notion-026cad.svg",
      "node-limit.svg"
    ],
    "nodeTypes": [
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Question and Answer Chain",
        "node-question-and-answer-chain.svg"
      ],
      [
        "Vector Store Retriever",
        "node-vector-store-retriever.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Supabase",
        "supabase-04d9c7.svg"
      ],
      [
        "Notion",
        "notion-026cad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Notion Trigger",
        "notion-026cad.svg"
      ],
      [
        "Supabase Vector Store",
        "supabase-04d9c7.svg"
      ],
      [
        "Summarize",
        "node-summarize.svg"
      ]
    ]
  },
  {
    "title": "Todoist inbox organisation",
    "description": "Use AI to organise tasks collected in a Todoist inbox.",
    "category": "Integrations",
    "steps": [
      "Schedule",
      "Todoist",
      "OpenAI",
      "Todoist"
    ],
    "tools": [
      "Todoist",
      "Schedule",
      "Map fields",
      "OpenAI",
      "Filter"
    ],
    "nodes": 7,
    "slug": "use-ai-to-organize-your-todoist-inbox-281127",
    "original": "Use AI to organize your Todoist Inbox",
    "id": "NSA-264",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "todoist-6cd56b.svg",
      "openai-96e911.svg",
      "todoist-6cd56b.svg"
    ],
    "nodeTypes": [
      [
        "Todoist",
        "todoist-6cd56b.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ]
    ]
  },
  {
    "title": "OpenRouter connection example",
    "description": "Connect n8n to OpenRouter to send model requests from a workflow.",
    "category": "AI assistants",
    "steps": [
      "Chat",
      "Map fields",
      "AI agent"
    ],
    "tools": [
      "Map fields",
      "Chat",
      "AI agent",
      "Memory buffer window",
      "OpenAI"
    ],
    "nodes": 5,
    "slug": "use-openrouter-in-n8n-versions-1-78-36be03",
    "original": "Use OpenRouter in n8n versions 1.78",
    "id": "NSA-265",
    "stepIcons": [
      "node-chat-trigger.svg",
      "fa-pen.svg",
      "node-ai-agent.svg"
    ],
    "nodeTypes": [
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ]
    ]
  },
  {
    "title": "Sub-workflows as agent tools",
    "description": "Expose one n8n workflow as a tool that another workflow can call.",
    "category": "Integrations",
    "steps": [
      "Sub-workflow",
      "HTTP request",
      "Map fields"
    ],
    "tools": [
      "Sub-workflow",
      "HTTP request",
      "Map fields"
    ],
    "nodes": 3,
    "slug": "using-external-workflows-as-tools-in-n8n-b6f893",
    "original": "Using External Workflows as Tools in n8n",
    "id": "NSA-266",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "node-http-request.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ]
    ]
  },
  {
    "title": "Campaign links and QR codes",
    "description": "Create tagged campaign links and QR codes, then report on activity with Google Analytics.",
    "category": "Integrations",
    "steps": [
      "Manual start",
      "Map fields",
      "Code",
      "HTTP request"
    ],
    "tools": [
      "OpenAI",
      "Memory buffer window",
      "Google analytics tool",
      "Manual start",
      "Map fields",
      "Code",
      "Airtable",
      "HTTP request",
      "Schedule",
      "AI agent",
      "Gmail"
    ],
    "nodes": 11,
    "slug": "utm-link-creator-qr-code-generator-with-scheduled-google-analytics-reports-875dcd",
    "original": "UTM Link Creator & QR Code Generator with Scheduled Google Analytics Reports",
    "id": "NSA-267",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-code.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Google Analytics",
        "analytics-b519b2.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ]
    ]
  },
  {
    "title": "HubSpot chat assistant",
    "description": "Use OpenAI and Airtable data to support conversations in HubSpot Chat.",
    "category": "Airtable",
    "steps": [
      "Webhook",
      "Airtable",
      "Switch",
      "Wait"
    ],
    "tools": [
      "HTTP request",
      "Switch",
      "Wait",
      "Code",
      "Condition",
      "Airtable",
      "OpenAI",
      "Webhook"
    ],
    "nodes": 26,
    "slug": "vassistant-for-hubspot-chat-using-openai-and-airtable-8d2742",
    "original": "vAssistant for HubSpot Chat using OpenAI and Airtable",
    "id": "NSA-268",
    "stepIcons": [
      "node-webhook.svg",
      "airtable-7eb7cb.svg",
      "node-switch.svg",
      "node-wait.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Airtable",
        "airtable-7eb7cb.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ]
    ]
  },
  {
    "title": "Vector analysis dataset preparation",
    "description": "Prepare a dataset for the nearest-neighbour and anomaly analysis examples.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Condition",
      "Filter",
      "HTTP request"
    ],
    "tools": [
      "Manual start",
      "Google cloud storage",
      "Map fields",
      "HTTP request",
      "Code",
      "Condition",
      "Filter"
    ],
    "nodes": 13,
    "slug": "vector-database-as-a-big-data-analysis-tool-for-ai-agents-1-3-anomaly-1-2-317c53",
    "original": "Vector Database as a Big Data Analysis Tool for AI Agents [1 3 anomaly][1 2 KNN]",
    "id": "NSA-269",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-if.svg",
      "node-filter.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Google Cloud Storage",
        "googlecloudstorage-1dd6ea.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ]
    ]
  },
  {
    "title": "Vector anomaly analysis setup",
    "description": "Prepare the vector database components used by the anomaly detection workflow.",
    "category": "Research & analytics",
    "steps": [
      "Manual start",
      "Split items",
      "HTTP request",
      "HTTP request"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Code",
      "Map fields",
      "Split items",
      "Merge"
    ],
    "nodes": 26,
    "slug": "vector-database-as-a-big-data-analysis-tool-for-ai-agents-2-3-anomaly-daff5f",
    "original": "Vector Database as a Big Data Analysis Tool for AI Agents [2 3 - anomaly]",
    "id": "NSA-270",
    "stepIcons": [
      "node-manual-trigger.svg",
      "node-split-out.svg",
      "node-http-request.svg",
      "node-http-request.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ]
    ]
  },
  {
    "title": "Venafi certificate bot for Slack",
    "description": "Interact with Venafi Cloud certificate operations through Slack.",
    "category": "Slack",
    "steps": [
      "Webhook",
      "Map fields",
      "Merge",
      "Slack"
    ],
    "tools": [
      "Venafi tls protect cloud",
      "Map fields",
      "Respond",
      "HTTP request",
      "Run workflow",
      "Condition",
      "Finish",
      "Merge",
      "OpenAI",
      "Slack",
      "Switch",
      "Webhook"
    ],
    "nodes": 26,
    "slug": "venafi-cloud-slack-cert-bot-d4e6bf",
    "original": "Venafi Cloud Slack Cert Bot",
    "id": "NSA-271",
    "stepIcons": [
      "node-webhook.svg",
      "fa-pen.svg",
      "node-merge.svg",
      "slack-ab55ca.svg"
    ],
    "nodeTypes": [
      [
        "Venafi TLS Protect Cloud",
        "venafi-fb5162.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "No Operation, do nothing",
        "node-no-operation.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Slack",
        "slack-ab55ca.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Webhook",
        "node-webhook.svg"
      ]
    ]
  },
  {
    "title": "Visual web extraction to Sheets",
    "description": "Use ScrapingBee and Gemini to extract web information for a Google Sheet.",
    "category": "Drive & Sheets",
    "steps": [
      "Manual start",
      "Map fields",
      "AI agent",
      "Google Sheets"
    ],
    "tools": [
      "Manual start",
      "HTTP request",
      "Structured output",
      "Gemini",
      "Split items",
      "Google Sheets",
      "Map fields",
      "Tool workflow",
      "AI agent",
      "Sub-workflow",
      "Markdown"
    ],
    "nodes": 14,
    "slug": "vision-based-ai-agent-scraper-with-google-sheets-scrapingbee-and-gemini-bb7bc1",
    "original": "Vision-Based AI Agent Scraper - with Google Sheets, ScrapingBee, and Gemini",
    "id": "NSA-272",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-ai-agent.svg",
      "googlesheets-292b17.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ]
    ]
  },
  {
    "title": "Visual regression review",
    "description": "Capture page views with Apify and compare their appearance with a vision model.",
    "category": "Research & analytics",
    "steps": [
      "Schedule",
      "Batch items",
      "Filter",
      "Linear"
    ],
    "tools": [
      "Google Drive",
      "Gemini",
      "Structured output",
      "Batch items",
      "Wait",
      "HTTP request",
      "Google Sheets",
      "Merge",
      "Schedule",
      "Filter",
      "Map fields",
      "Aggregate",
      "Linear",
      "Manual start",
      "AI chain"
    ],
    "nodes": 24,
    "slug": "visual-regression-testing-with-apify-and-ai-vision-model-5102df",
    "original": "Visual Regression Testing with Apify and AI Vision Model",
    "id": "NSA-273",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "fa-th-large.svg",
      "node-filter.svg",
      "linear-5f4b39.svg"
    ],
    "nodeTypes": [
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Structured Output Parser",
        "node-structured-output-parser.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Wait",
        "node-wait.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Google Sheets ",
        "googlesheets-292b17.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Linear",
        "linear-5f4b39.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ]
    ]
  },
  {
    "title": "SQL query visualisation",
    "description": "Use OpenAI and QuickChart to visualise the results of a SQL agent query.",
    "category": "Integrations",
    "steps": [
      "Chat",
      "AI agent",
      "Map fields",
      "Map fields"
    ],
    "tools": [
      "OpenAI",
      "Run workflow",
      "Sub-workflow",
      "HTTP request",
      "Map fields",
      "Chat",
      "AI agent",
      "Memory buffer window",
      "Text classifier",
      "Extract fields"
    ],
    "nodes": 14,
    "slug": "visualize-your-sql-agent-queries-with-openai-and-quickchart-io-c3f6e9",
    "original": "Visualize your SQL Agent queries with OpenAI and Quickchart.io",
    "id": "NSA-274",
    "stepIcons": [
      "node-chat-trigger.svg",
      "node-ai-agent.svg",
      "fa-pen.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Execute Sub-workflow",
        "node-execute-sub-workflow.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Simple Memory",
        "node-simple-memory.svg"
      ],
      [
        "Text Classifier",
        "node-text-classifier.svg"
      ],
      [
        "Information Extractor",
        "node-information-extractor.svg"
      ]
    ]
  },
  {
    "title": "WordPress knowledge chatbot",
    "description": "Use Supabase retrieval and OpenAI to answer visitor questions on a WordPress site.",
    "category": "WordPress",
    "steps": [
      "Schedule",
      "Map fields",
      "PostgreSQL",
      "Map fields"
    ],
    "tools": [
      "Manual start",
      "Embeddings open ai",
      "Document default data loader",
      "Text splitter token splitter",
      "OpenAI",
      "Memory postgres chat",
      "Respond",
      "Map fields",
      "Markdown",
      "PostgreSQL",
      "Aggregate",
      "Wordpress",
      "Filter",
      "Supabase",
      "Schedule",
      "HTTP request",
      "Batch items",
      "Vector store supabase",
      "Merge",
      "Switch",
      "Chat",
      "AI agent"
    ],
    "nodes": 45,
    "slug": "wordpress-ai-chatbot-to-enhance-user-experience-with-supabase-and-openai-58c02e",
    "original": "WordPress - AI Chatbot to enhance user experience - with Supabase and OpenAI",
    "id": "NSA-275",
    "stepIcons": [
      "node-schedule-trigger.svg",
      "fa-pen.svg",
      "postgres-f533f1.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Embeddings OpenAI",
        "openailight-3e96ad.svg"
      ],
      [
        "Default Data Loader",
        "node-default-data-loader.svg"
      ],
      [
        "Token Splitter",
        "node-token-splitter.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Postgres Chat Memory",
        "postgres-f533f1.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "Postgres",
        "postgres-f533f1.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "Wordpress",
        "wordpress-58b5b7.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Supabase",
        "supabase-04d9c7.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "Supabase Vector Store",
        "supabase-04d9c7.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Switch",
        "node-switch.svg"
      ],
      [
        "Chat Trigger",
        "node-chat-trigger.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ]
    ]
  },
  {
    "title": "Keyword-to-article drafting",
    "description": "Turn seed keywords into a WordPress article draft.",
    "category": "WordPress",
    "steps": [
      "Form",
      "Condition",
      "Wordpress",
      "Respond"
    ],
    "tools": [
      "Form",
      "Map fields",
      "Condition",
      "Split items",
      "Merge",
      "Code",
      "Wordpress",
      "HTTP request",
      "Respond",
      "OpenAI",
      "Tool wikipedia"
    ],
    "nodes": 15,
    "slug": "write-a-wordpress-post-with-ai-starting-from-a-few-keywords-54b4ef",
    "original": "Write a WordPress post with AI (starting from a few keywords)",
    "id": "NSA-276",
    "stepIcons": [
      "node-form-trigger.svg",
      "node-if.svg",
      "wordpress-58b5b7.svg",
      "node-respond-to-webhook.svg"
    ],
    "nodeTypes": [
      [
        "n8n Form Trigger",
        "node-form-trigger.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "If",
        "node-if.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Wordpress",
        "wordpress-58b5b7.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Respond to Webhook",
        "node-respond-to-webhook.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Wikipedia",
        "wikipedia-24fcdc.svg"
      ]
    ]
  },
  {
    "title": "Zoom meeting follow-up",
    "description": "Convert meeting material into an email summary, ClickUp tasks and a follow-up call.",
    "category": "Integrations",
    "steps": [
      "Manual start",
      "Map fields",
      "HTTP request",
      "Email send"
    ],
    "tools": [
      "OpenAI",
      "Manual start",
      "Stop and error",
      "Zoom",
      "Map fields",
      "Batch items",
      "HTTP request",
      "Extract from file",
      "Code",
      "Email send",
      "Tool workflow",
      "AI agent",
      "Microsoft outlook tool",
      "Filter",
      "Sub-workflow",
      "Split items",
      "Click up"
    ],
    "nodes": 22,
    "slug": "zoom-ai-meeting-assistant-creates-mail-summary-clickup-tasks-and-follow-up-da8a85",
    "original": "Zoom AI Meeting Assistant creates mail summary, ClickUp tasks and follow-up call",
    "id": "NSA-277",
    "stepIcons": [
      "node-manual-trigger.svg",
      "fa-pen.svg",
      "node-http-request.svg",
      "node-send-mail.svg"
    ],
    "nodeTypes": [
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Manual Trigger",
        "node-manual-trigger.svg"
      ],
      [
        "Stop and Error",
        "node-stop-and-error.svg"
      ],
      [
        "Zoom",
        "zoom-00d196.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Split In Batches",
        "fa-th-large.svg"
      ],
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Extract from File",
        "node-extract-from-file.svg"
      ],
      [
        "OpenAI",
        "openai-96e911.svg"
      ],
      [
        "Code",
        "node-code.svg"
      ],
      [
        "Send Email",
        "node-send-mail.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Microsoft Outlook",
        "outlook-0dd583.svg"
      ],
      [
        "Filter",
        "node-filter.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "ClickUp",
        "clickup-76b938.svg"
      ]
    ]
  },
  {
    "title": "n8n creator leaderboard report",
    "description": "Produce a report on the n8n creator leaderboard using an AI agent.",
    "category": "AI assistants",
    "steps": [
      "Sub-workflow",
      "Map fields",
      "Map fields",
      "Map fields"
    ],
    "tools": [
      "HTTP request",
      "Map fields",
      "Aggregate",
      "OpenAI",
      "Sub-workflow",
      "Tool workflow",
      "Convert to file",
      "Read write file",
      "Merge",
      "Split items",
      "Sort",
      "Schedule",
      "Limit",
      "Google Drive",
      "Markdown",
      "AI agent",
      "Gemini",
      "AI chain",
      "Gmail",
      "Telegram"
    ],
    "nodes": 31,
    "slug": "ai-agent-for-top-n8n-creators-leaderboard-reporting-ee4b10",
    "original": "💻 AI Agent for Top n8n Creators Leaderboard Reporting",
    "id": "NSA-278",
    "stepIcons": [
      "node-sub-workflow-trigger.svg",
      "fa-pen.svg",
      "fa-pen.svg",
      "fa-pen.svg"
    ],
    "nodeTypes": [
      [
        "HTTP Request",
        "node-http-request.svg"
      ],
      [
        "Set",
        "fa-pen.svg"
      ],
      [
        "Aggregate",
        "node-aggregate.svg"
      ],
      [
        "OpenAI Chat Model",
        "openailight-3e96ad.svg"
      ],
      [
        "Execute Workflow Trigger",
        "node-sub-workflow-trigger.svg"
      ],
      [
        "Call n8n Workflow Tool",
        "node-call-n8n-sub-workflow-tool.svg"
      ],
      [
        "Convert to File",
        "node-convert-to-file.svg"
      ],
      [
        "Read/Write Files from Disk",
        "node-read-write-files-from-disk.svg"
      ],
      [
        "Merge",
        "node-merge.svg"
      ],
      [
        "Split Out",
        "node-split-out.svg"
      ],
      [
        "Sort",
        "node-sort.svg"
      ],
      [
        "Schedule Trigger",
        "node-schedule-trigger.svg"
      ],
      [
        "Limit",
        "node-limit.svg"
      ],
      [
        "Google Drive",
        "googledrive-f12f3a.svg"
      ],
      [
        "Markdown",
        "node-markdown.svg"
      ],
      [
        "AI Agent",
        "node-ai-agent.svg"
      ],
      [
        "Google Gemini Chat Model",
        "google-a15256.svg"
      ],
      [
        "Basic LLM Chain",
        "node-basic-llm-chain.svg"
      ],
      [
        "Gmail",
        "gmail-08c365.svg"
      ],
      [
        "Telegram",
        "telegram-20080e.svg"
      ]
    ]
  }
];
