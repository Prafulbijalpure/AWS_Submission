const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000";

app.get("/", (req, res) => {
  res.send(`<html>
  <body>
    <h1>Hello from Express frontend</h1>
    <script>
      fetch('${BACKEND_URL}/api/hello')
        .then(r => r.json())
        .then(d => {
          const p = document.createElement('p');
          p.innerText = d.message;
          document.body.appendChild(p);
        });
    </script>
  </body>
  </html>`);
});

app.listen(PORT, () => console.log("Express running on", PORT));
