/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

  images: {
    remotePatterns: [
      // //"image_url": "https://i.ibb.co/M23fhxm/unsplash-Eh-Tc-C9s-YXsw.png"
      // {
      //   protocol: 'https',
      //   hostname: 'i.ibb.co',
      //   port: '',
      //   pathname: '/**',
      // },
      // // "img": "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHw%3D&w=1000&q=80"
      // {
      //   protocol: 'https',
      //   hostname: 'images.unsplash.com',
      //   port: '',
      //   pathname: '/**',
      // }

      {
        protocol: 'https',
        hostname: '**',
        port: '',
        
      }
    ]
  },
};

export default nextConfig;
