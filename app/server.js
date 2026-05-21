const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://mongo:27017/feedbackDB");

const Feedback = mongoose.model("Feedback", {
  name: String,
  message: String
});

app.get("/", async (req, res) => {
  const feedbacks = await Feedback.find();

  let rows = "";

  feedbacks.forEach((item) => {
    rows += `
      <tr>
        <td>${item.name}</td>
        <td>${item.message}</td>
      </tr>
    `;
  });

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Student Feedback System</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body {
          background: linear-gradient(135deg, #667eea, #764ba2);
          min-height: 100vh;
          padding: 30px;
        }

        .container {
          max-width: 1000px;
          margin: auto;
        }

        .card {
          background: white;
          padding: 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          margin-bottom: 30px;
        }

        h1 {
          text-align: center;
          margin-bottom: 10px;
          color: #333;
        }

        p {
          text-align: center;
          color: gray;
          margin-bottom: 20px;
        }

        input, textarea {
          width: 100%;
          padding: 14px;
          margin-bottom: 15px;
          border: 1px solid #ddd;
          border-radius: 10px;
          font-size: 15px;
        }

        textarea {
          height: 100px;
          resize: none;
        }

        button {
          width: 100%;
          padding: 14px;
          background: #667eea;
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-size: 16px;
        }

        button:hover {
          background: #5a67d8;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }

        th, td {
          padding: 15px;
          border: 1px solid #ddd;
          text-align: center;
        }

        th {
          background: #667eea;
          color: white;
        }
      </style>
    </head>
    <body>
      <div class="container">

        <div class="card">
          <h1>Student Feedback System</h1>
          <p>We value your feedback</p>

          <form action="/feedback" method="POST">
            <input type="text" name="name" placeholder="Enter your name" required>
            <textarea name="message" placeholder="Enter feedback" required></textarea>
            <button type="submit">Submit Feedback</button>
          </form>
        </div>

        <div class="card">
          <h1>Submitted Feedbacks</h1>

          <table>
            <tr>
              <th>Name</th>
              <th>Feedback</th>
            </tr>
            ${rows}
          </table>
        </div>

      </div>
    </body>
    </html>
  `);
});

app.post("/feedback", async (req, res) => {
  const feedback = new Feedback(req.body);
  await feedback.save();
  res.redirect("/");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});