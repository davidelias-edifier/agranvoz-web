import './globals.css';import Nav from '../components/Nav';import Footer from '../components/Footer';
export const metadata={title:'A Gran Voz | Israel y las Naciones',description:'Ministerio de comunicación, enseñanza, intercesión y movilización misionera.'};
export default function RootLayout({children}){return <html lang="es"><body><Nav/>{children}<Footer/></body></html>}
