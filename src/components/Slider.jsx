import React, { useState, useEffect } from "react";

const images = ["/Images/bedari1.jpg", "/Images/bedari2.jpeg", "/Images/bedari5.jpg"];

const Slider = () => {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % images.length);
        setAnimate(true);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-[350px] h-[450px] bg-orange-100 overflow-hidden shadow-md mb-4 mx-auto flex items-center justify-center">
      <img
        src={images[index]}
        alt="slide"
        className={`w-full h-full  transition-all duration-1000 ${
          animate ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      />
    </div>
  );
};

export default Slider;













// import React, { useState, useEffect } from "react";

// const images = ["/Images/bedari-talib.jpg", "/Images/eslah.jpg", "/Images/quraan.jpg"];

// const Slider = () => {
//   const [index, setIndex] = useState(0);
//   const [animate, setAnimate] = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setAnimate(false);
//       setTimeout(() => {
//         setIndex((prev) => (prev + 1) % images.length);
//         setAnimate(true);
//       }, 300);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="w-[350px] h-[350px] bg-orange-100 rounded-xl overflow-hidden shadow-md mb-4 mx-auto flex items-center justify-center">
//       <img
//         src={images[index]}
//         alt="slide"
//         className={`w-[350px] h-[350px] object-cover transition-all duration-1000 ${
//           animate ? "scale-100 opacity-100" : "scale-95 opacity-0"
//         }`}
//       />
//     </div>
//   );
// };

// export default Slider;










// // import React, { useState, useEffect } from "react";

// // const images = ["/Images/bedari-talib.jpg", "/Images/eslah.jpg", "/Images/quraan.jpg"];

// // const Slider = () => {
// //   const [index, setIndex] = useState(0);
// //   const [animate, setAnimate] = useState(false);

// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setAnimate(false);
// //       setTimeout(() => {
// //         setIndex((prev) => (prev + 1) % images.length);
// //         setAnimate(true);
// //       }, 300);
// //     }, 4000);

// //     return () => clearInterval(interval);
// //   }, []);

// //   return (
// //     <div className="w-[300px] h-[300px] bg-orange-100 rounded-xl overflow-hidden shadow-md relative mb-4 mx-auto flex items-center justify-center">
// //       <img
// //         src={images[index]}
// //         alt="slide"
// //         className={`w-[300px] h-[300px] object-cover absolute top-0 left-0 transition-all duration-1000 ${
// //           animate ? "opacity-100 scale-100" : "opacity-0 scale-95"
// //         }`}
// //       />
// //     </div>
// //   );
// // };

// // export default Slider;







// // // import React, { useState, useEffect } from "react";

// // // const images = ["/Images/bedari-talib.jpg", "/Images/eslah.jpg", "/Images/quraan.jpg"];

// // // const Slider = () => {
// // //   const [index, setIndex] = useState(0);
// // //   const [animate, setAnimate] = useState(false);

// // //   useEffect(() => {
// // //     const interval = setInterval(() => {
// // //       setAnimate(false);
// // //       setTimeout(() => {
// // //         setIndex((prev) => (prev + 1) % images.length);
// // //         setAnimate(true);
// // //       }, 300); // time to wait before next image
// // //     }, 4000);

// // //     return () => clearInterval(interval);
// // //   }, []);

// // //   return (
// // //     <div className="w-100 h-120 bg-orange-100 flex items-center justify-center rounded-xl overflow-hidden shadow-md mb-4">
// // //       <img
// // //         src={images[index]}
// // //         alt="slide"
// // //         className={`w-100 h-120 object-cover transition-transform duration-1000 ${
// // //           animate ? "scale-100 opacity-100" : "scale-95 opacity-0"
// // //         }`}
// // //       />
// // //     </div>
// // //   );
// // // };

// // // export default Slider;
