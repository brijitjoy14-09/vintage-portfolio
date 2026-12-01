
const books = [
  {
    title: 'Butter',
    author: 'Asako Yuzuki',
    image: '/images/hobbies/butter-asaki.jpeg',
    thought:
      "A fascinating read that introduced me to aspects of Japanese culture, food, and the relationship people share with it. What stayed with me most was the protagonist's journey of self-reflection and the way her perspective evolves throughout the story.",
  },
  {
    title: 'Earthquake',
    author: 'Ruskin Bond',
    image: '/images/hobbies/ruskin-bond.jpeg',
    thought: 'A compelling read that reflects Ruskin Bond\'s storytelling style and his ability to explore human experiences through simple yet engaging narratives. It was another opportunity to explore his writing and appreciate his way of presenting stories.',
  },
  {
    title: 'The Kite Runner',
    author: 'Khaled Hosseini',
    image: '/images/hobbies/kite-runner.jpeg',
    thought: 'A deeply moving story about friendship, betrayal, guilt, and redemption. Its emotional depth and powerful storytelling make it a book that stays with you long after you finish reading.',
  },
  {
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    image: '/images/hobbies/silent-patient.jpeg',
    thought: 'One of my personal favourites! A gripping psychological thriller filled with mystery, unexpected revelations, and an ending that makes you rethink everything you have read.',
  },
];

function Hobbies() {
  return (
    <section className="hobbies-section" id="hobbies">
      <div className="section-label">03 / BEYOND THE CODE</div>

      <h2>A few things that make me, me.</h2>

      <p className="hobbies-intro">
        Beyond programming, I find joy in reading,
        painting, and solving puzzles.
      </p>

      {/* READING */}
      <div className="hobby-category">
        <span className="hobby-label">01 — READING</span>
        <h3>Between the Pages.</h3>
        <p className="hobby-description">
          Stories, perspectives, and worlds discovered through books.
        </p>

        <div className="book-grid">
          {books.map((book) => (
            <article className="book-card" key={book.title}>
              <div className="book-cover">
                <img src={book.image} alt={book.title} />
              </div>

              <div className="book-info">
                <h4>{book.title}</h4>
                <p className="book-author">{book.author}</p>

                {book.thought && (
                  <p className="book-thought">{book.thought}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* PAINTING */}
      <div className="hobby-category">
        <span className="hobby-label">02 — PAINTING</span>
        <h3>The Art Corner.</h3>
        <p className="hobby-description">
          A collection of little creations made over the years.
        </p>

        <div className="painting-gallery">
          <img
            src="/images/hobbies/my-paintings.jpeg"
            alt="My collection of paintings"
          />
        </div>
      </div>

      {/* RUBIK'S CUBES */}
      <div className="hobby-category">
        <span className="hobby-label">03 — PUZZLES</span>
        <h3>The Puzzle Mind.</h3>
        <p className="hobby-description">
          I enjoy solving Rubik's cubes and challenging myself
          with different combinations and patterns.
        </p>

        <div className="cube-list">
          <div className="cube-item">
            <span>2×2</span>
            <p>Rubik's Cube</p>
          </div>

          <div className="cube-item">
            <span>5×5</span>
            <p>Rubik's Cube</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hobbies;
