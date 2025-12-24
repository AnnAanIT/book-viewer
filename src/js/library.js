fetch("/books.json")
  .then(res => res.json())
  .then(data => {
    const lib = document.getElementById("library");

    data.books.forEach(book => {
      const card = document.createElement("div");
      card.className = "book-card";

      card.innerHTML = `
        <img src="${book.cover}" />
        <div class="book-title">${book.title}</div>
      `;

      card.onclick = () => {
        location.href =
          `/reader.html?manifest=${encodeURIComponent(book.manifest)}`;
      };

      lib.appendChild(card);
    });
  });
