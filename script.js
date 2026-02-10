fetch("/posts")
  .then(res => res.json())
  .then(data => {
    const blogs = document.getElementById("blogs");

    data.forEach(post => {
      blogs.innerHTML += `
        <div class="blog-card">
          <h3>${post.title}</h3>
          <p>${post.content}</p>
          <small>${post.date}</small>
        </div>
      `;
    });
  });

document.getElementById("blogForm").addEventListener("submit", e => {
  e.preventDefault();

  fetch("/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      content: content.value,
      date: new Date().toDateString()
    })
  }).then(() => location.reload());
});
