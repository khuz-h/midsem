<html>
    <head>
        <title>Update Content</title>
    </head>
    <body>
        <h3 id="sub-heading">Old Version of Sub Heading</h3>
        <p id="main-paragraph">This is the old version of the paragraph</p>
        <script>
            const heading = document.getElementById("sub-heading");
            const paragraph = document.getElementById("main-paragraph");

            heading.textContent = "FOREX SCARCITY EFFECTS";
            paragraph.textContent = "Imports are hard to accumilate as we do not have enough foreign currency to bring them in, which affects the economy heavily";
        </script>
    </body>
</html>