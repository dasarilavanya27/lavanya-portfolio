export const PORTFOLIO_ASSISTANT_ASK_EVENT = "portfolio-assistant:ask";

export const assistantSuggestedQuestions = [
	"What is Lavanya's experience with AWS?",
	"Has Lavanya mentored junior engineers?",
	"Tell me about her Generative AI experience.",
	"What are her major engineering achievements?",
	"Is she open to opportunities in Bengaluru and Hyderabad?",
];

export function askPortfolioAssistant(question: string) {
	window.dispatchEvent(
		new CustomEvent(PORTFOLIO_ASSISTANT_ASK_EVENT, { detail: { question } }),
	);
}
