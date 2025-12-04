const micBtn = document.getElementById("micBtn");
const textBox = document.getElementById("textResult");
const output = document.getElementById("output");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.interimResults = false;

micBtn.onclick = () => {
    recognition.start();
};

recognition.onresult = (e) => {
    const text = e.results[0][0].transcript;
    textBox.value = text;

    fetch(`/api/search?q=${text}`)
        .then(res => res.json())
        .then(data => {
            let html = "<b>Search Results:</b><br>";
            if (data.results.length > 0) {
                data.results.forEach(item => {
                    html += `ID: ${item.id}, Name: ${item.name}<br>`;
                });
            } else {
                html += "No results found!";
            }
            output.innerHTML = html;
        });
};
