
const quizdownTranslations = {
    "Your quiz results": "Risultati del quiz",
    "Show hint": "Mostra suggerimento",
    "Previous": "Precedente",
    "Next": "Avanti",
    "Evaluate": "Valuta",
    "One more time!": "Riprova",
    "Click a result line below to see your answers and feedback.":
    "Fai clic su una riga dei risultati qui sotto per visualizzare le tue risposte e il relativo feedback.",
};

const quizdownObservers = new WeakSet();
const quizdownRoots = new WeakSet();

function translateQuizdownElement(root) {

    // Translate headings and paragraphs
    root.querySelectorAll("h3, p").forEach(element => {
        const original = element.textContent.trim();

        if (quizdownTranslations[original]) {
            element.textContent = quizdownTranslations[original];
        }
    });

    // Translate button tooltips
    root.querySelectorAll("button[title]").forEach(button => {
        const original = button.getAttribute("title");

        if (quizdownTranslations[original]) {
            button.setAttribute("title", quizdownTranslations[original]);
        }
    });
}

function observeQuizdownShadowRoot(root) {

    if (!root || quizdownObservers.has(root)) return;

    quizdownObservers.add(root);

    // Translate existing elements
    translateQuizdownElement(root);

    // Observe future changes inside Quizdown
    const observer = new MutationObserver(() => {
        translateQuizdownElement(root);
    });

    observer.observe(root, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["title"]
    });

    console.log("Quizdown Shadow DOM observed.");
}

function discoverQuizdown() {

    document.querySelectorAll(".quizdown").forEach(quiz => {

        if (quiz.shadowRoot) {
            observeQuizdownShadowRoot(quiz.shadowRoot);
        }

    });

}

function initializeQuizdownTranslations() {

    // Look for Quizdown instances already present
    discoverQuizdown();

    // Observe the main document for dynamically created elements
    const pageObserver = new MutationObserver(() => {
        discoverQuizdown();
    });

    pageObserver.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    console.log("Quizdown Italian translations initialized.");
}

// Initialize when the document is ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeQuizdownTranslations);
} else {
    initializeQuizdownTranslations();
}
