import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const supabase = createClient(
    "https://clhndahzzffzymskyrdp.supabase.co",
    "sb_publishable_usNX2fKKBj5lfukmOdPXdg_WMx6e3US"
);

import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@12/dist/mermaid.esm.min.mjs";

mermaid.initialize({
    startOnLoad: false
});

let response = await fetch("architecture.mmd");
let code = await response.text();

document.getElementById("source").textContent = code;

let result = await mermaid.render("ffcDiagram", code);

document.getElementById("diagram").innerHTML = result.svg;

// Submit Suggestion
document.getElementById("submit").onclick = async function() {

    let section = document.getElementById("section").value;
    let suggestion = document.getElementById("suggestion").value.trim();

    if (suggestion === "") {
        alert("Please enter a suggestion");
        return;
    }

    let { error } = await supabase
        .from("suggestions")
        .insert({ section, suggestion });

    if (error) {
        alert(error.message);
        return;
    }

    document.getElementById("suggestion").value = "";

    await loadComments();
};// Copy Code
document.getElementById("copy").onclick = async function() {

    await navigator.clipboard.writeText(code);

    alert("Code copied!");
};

async function loadComments() {

    let { data, error } = await supabase
        .from("suggestions")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.log(error.message);
        return;
    }

    document.getElementById("comments").innerHTML = "";

    for (let item of data) {

        let comment = document.createElement("div");

        comment.className = "comment";

        comment.textContent = item.section + ": " +
                              item.suggestion;

        document.getElementById("comments").appendChild(comment);
    }
}

loadComments();