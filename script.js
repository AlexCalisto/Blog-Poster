const API_URL = "http://localhost:3000";

const form = document.getElementById("blogForm");
const responseMsg = document.getElementById("responseMsg");
const getBlogBtn = document.getElementById("getBlogBtn");
const blogDisplay = document.getElementById("blogDisplay");


form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const blog = {
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value.trim(),
    description: document.getElementById("description").value.trim(),
    content: document.getElementById("content").value.trim(),
  };

  try {
    const res = await fetch(`${API_URL}/blog`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog),
    });

    const data = await res.json();

    if (res.ok) {
      responseMsg.style.color = "green";
      responseMsg.textContent = data.message;
      form.reset();
    } else {
      responseMsg.style.color = "yellow";
      responseMsg.textContent = data.message;
    }
  } catch (error) {
    responseMsg.style.color = "red";
    responseMsg.textContent = "Error connecting to server.";
  }
});


getBlogBtn.addEventListener("click", async () => {
  const id = document.getElementById("blogId").value;

  if (!id) {
    blogDisplay.innerHTML = "<p style='color:yellow;'>Please enter a blog ID.</p>";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/blog/${id}`);
    const data = await res.json();

    if (res.ok) {
      const blog = data.data;
      blogDisplay.innerHTML = `
        <h4>${blog.title}</h4>
        <p><strong>Category:</strong> ${blog.category}</p>
        <p><strong>Description:</strong> ${blog.description}</p>
        <p>${blog.content}</p>
      `;
    } else {
      blogDisplay.innerHTML = `<p style="color:red;">${data.message}</p>`;
    }
  } catch (error) {
    blogDisplay.innerHTML = "<p style='color:red;'>Error fetching blog.</p>";
  }
});
