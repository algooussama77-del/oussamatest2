function convertToBinary() {
    const text = document.getElementById("textInput").value;
    let binaryResult = "";

    for (let i = 0; i < text.length; i++) {
        let binary = text[i].charCodeAt(0).toString(2);
        binaryResult += binary.padStart(8, '0') + " ";
    }

    document.getElementById("output").innerText =
        binaryResult || "ENTER DATA...";
}
