import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareFacebook, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons';

export default function SocialIcons() {
  return (
    <>
      <div>
        <div className="text-white flex flex-col justify-center h-screen fixed left-0">
          <ul>
            {/* Facebook */}
            <li className='flex w-[160px] justify-between items-center mt-1 rounded'>
              <a
                href="https://www.facebook.com/BedariEmillat/"
                target="_blank"
                rel="noopener noreferrer"
                className='flex h-[40px] justify-between items-center w-full bg-blue-600 ml-[-120px] hover:ml-[0px] duration-300 '
              >
                Facebook <FontAwesomeIcon size='2x' icon={faSquareFacebook} className='mr-1' />
              </a>
            </li>

            {/* WhatsApp */}
            <li className='flex w-[160px] justify-between items-center mt-1 rounded'>
              <a
                href="https://chat.whatsapp.com/GnvBd8JsZs2BdwigyVx0Tu"
                target="_blank"
                rel="noopener noreferrer"
                className='flex h-[40px] justify-between items-center w-full bg-green-600 ml-[-120px] hover:ml-[0px] duration-300 '
              >
                WhatsApp <FontAwesomeIcon size='2x' icon={faWhatsapp} className='mr-1' />
              </a>
            </li>

            {/* YouTube */}
            <li className='flex w-[160px] justify-between items-center mt-1 rounded'>
              <a
                href="https://www.youtube.com/channel/UC4KDxrBV_CCMKiJbMRCZKMQ"
                target="_blank"
                rel="noopener noreferrer"
                className='flex h-[40px] justify-between items-center w-full bg-red-600 ml-[-120px] hover:ml-[0px] duration-300 '
              >
                YouTube <FontAwesomeIcon size='2x' icon={faYoutube} className='mr-1' />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}















// import React from 'react';
// import { NavLink } from 'react-router-dom'; // Import NavLink from react-router-dom
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faSquareFacebook, faWhatsapp, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

// export default function SocialIcons() {
//   return (
//     <>
//       <div className=''>
//         <div className="text-white flex flex-col justify-center h-screen fixed left-0">
//           <ul>

//             <li className='flex w-[160px] justify-between items-center mt-1 rounded'>
//               <NavLink to="/facebook" className='flex h-[40px] justify-between items-center w-full bg-blue-600 ml-[-120px] hover:ml-[0px] duration-300'>
//                 Facebook <FontAwesomeIcon size='2x' icon={faSquareFacebook} className='mr-1'/>
//               </NavLink>
//             </li>

//             <li className='flex w-[160px] justify-between items-center mt-1 rounded'>
//               <NavLink to="/whatsapp" className='flex h-[40px] justify-between items-center w-full bg-green-600 ml-[-120px] hover:ml-[0px] duration-300'>
//                 Whatsapp <FontAwesomeIcon size='2x' icon={faWhatsapp} className='mr-1'/>
//               </NavLink>
//             </li>

//             <li className='flex w-[160px] justify-between items-center mt-1 rounded'>
//               <NavLink to="/twitter" className='flex h-[40px] justify-between items-center w-full bg-blue-400 ml-[-120px] hover:ml-[0px] duration-300'>
//                 Twitter <FontAwesomeIcon size='2x' icon={faTwitter} className='mr-1'/>
//               </NavLink>
//             </li>


//           </ul>
//         </div>
//       </div>
//     </>
//   );
// }
