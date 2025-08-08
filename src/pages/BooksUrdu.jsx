import React from "react";
import Header from "../components/Header";

const books = [
  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari1.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari2.jpeg",
    pdf: "/pdfs/tamana.pdf",
  },
  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari3.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari4.jpg",
    pdf: "/pdfs/tamana.pdf",
  },
  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari5.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari3.jpg",
    pdf: "/pdfs/tamana.pdf",
  },

  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari1.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari2.jpeg",
    pdf: "/pdfs/tamana.pdf",
  },
  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari3.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari4.jpg",
    pdf: "/pdfs/tamana.pdf",
  },
  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari5.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari3.jpg",
    pdf: "/pdfs/tamana.pdf",
  },

  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari1.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari2.jpeg",
    pdf: "/pdfs/tamana.pdf",
  },
  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari3.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari4.jpg",
    pdf: "/pdfs/tamana.pdf",
  },
  {
    // title: "اللہ کا طالب",
    image: "/Images/bedari5.jpg",
    pdf: "/pdfs/allah-ka-talib.pdf",
  },
  {
    // title: "تمنا کے جام",
    image: "/Images/bedari3.jpg",
    pdf: "/pdfs/tamana.pdf",
  },
  // 👇 Add more books with portrait & landscape mix
];

const BooksUrdu = () => {
  const banner = (
    <>
      <img
        src="/Images/bismillah.png"
        alt="Bismillah"
        className="mx-auto w-40"
      />
      <h2 className="text-3xl font-bold mt-4 text-center">اردو کتب</h2>
    </>
  );

  return (
    <>
      <Header banner={banner} />
      <div className="max-w-5xl mx-auto p-4 mt-4">
        {/* Masonry Columns */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-8 space-y-4 ">
          {books.map((book, index) => (
            <a
              key={index}
              href={book.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="break-inside-avoid block border-1 border-dashed rounded hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(0,0,0,0.8)]"
            >
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-auto rounded"
              />
              {/* <p className="text-center text-orange-800 mt-2 font-semibold">
                {book.title}
              </p> */}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default BooksUrdu;

















// import React from "react";
// import Header from "../components/Header";

// const books = [
//   {
//     title: "تمناۓ کاآم",
//     image: "/Images/bedari1.jpg", // image path
//     pdf: "/pdfs/book1.pdf",           // pdf path
//   },
//   {
//     title: "اللہ کا طالب",
//     image: "/Images/bedari3.jpg",
//     pdf: "/pdfs/book2.pdf",
//   },
//   {
//     title: "دعاؤں کی قبولیت کا عمل",
//     image: "/Images/bedari2.jpeg",
//     pdf: "/pdfs/book3.pdf",
//     width: 250,  // Manually set width
//     height: 350  // Manually set height

//   },
//   {
//     title: "تمناۓ کاآم",
//     image: "/Images/bedari1.jpg", // image path
//     pdf: "/pdfs/book1.pdf",           // pdf path
//   },
//   {
//     title: "اللہ کا طالب",
//     image: "/Images/bedari3.jpg",
//     pdf: "/pdfs/book2.pdf",
//   },
//   {
//     title: "دعاؤں کی قبولیت کا عمل",
//     image: "/Images/bedari2.jpeg",
//     pdf: "/pdfs/book3.pdf",
//   },
//   // ... more books
// ];

// const BooksUrdu = () => {
//   const banner = (
//     <>
//       <img src="/Images/bismillah.png" alt="Bismillah" className="mx-auto w-40" />
//       <h2 className="text-3xl font-bold mt-4 text-center">اردو کتب</h2>
//     </>
//   );

//   return (
//     <>
//       <Header banner={banner} />

//       <div className="max-w-6xl mx-auto p-4">
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {books.map((book, index) => (
//             <a
//               href={book.pdf}
//               target="_blank"
//               rel="noopener noreferrer"
//               key={index}
//               className="border-2 border-dashed border-orange-400 p-2 rounded-lg shadow hover:shadow-lg transition"
//             >
//               <img
//                 src={book.image}
//                 alt={book.title}
//                 className="w-full h-auto object-cover rounded"
//               />
//               <p className="mt-2 text-center font-bold text-orange-800">{book.title}</p>
//             </a>
//           ))}
//         </div>
//       </div>
      
//     </>
//   );
// };

// export default BooksUrdu;



















// // src/pages/BooksUrdu.jsx
// import React from "react";
// import Header from "../components/Header";

// const BooksUrdu = () => {
//   const banner = (
//     <>
//       <img src="/Images/bismillah.png" alt="Bismillah" className="mx-auto w-40" />
//       <h2 className="text-3xl font-bold mt-4 text-center">اردو کتب</h2>
//     </>
//   );

//   return (
//     <>
//       <Header banner={banner} />
//       <div className="max-w-6xl mx-auto p-4 text-center">
//       </div>
//     </>
//   );
// };

// export default BooksUrdu;
