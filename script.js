async function loadPosts() {
  const res = await fetch("http://localhost:3000/posts");
  const data = await res.json();

  const filter = document.getElementById("filter").value;
  const container = document.getElementById("posts");

  container.innerHTML = "";

  data.forEach(post => {
    if (filter === "All" || post.category === filter) {
      const div = document.createElement("div");

      div.innerHTML = `
        <h3>${post.title}</h3>
        <b>${post.category}</b>
        <p>${post.body}</p>
        <small>Posted at ${post.time}</small>
        <hr>
      `;

      container.appendChild(div);
    }
  });
}

loadPosts();
