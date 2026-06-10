import { FiMail, FiGithub } from 'react-icons/fi'

export const email = 'manurodaspinilla@gmail.com'
export const githubUser = 'Nuel2004'
export const githubUrl = 'https://github.com/Nuel2004'

// TODO: añadir Instagram y WhatsApp cuando se tengan los datos
// { name: 'Instagram', url: 'https://instagram.com/...', icon: FiInstagram }
// { name: 'WhatsApp', url: 'https://wa.me/34XXXXXXXXX', icon: FaWhatsapp }
export const socialLinks = [
  { name: 'GitHub', url: githubUrl, icon: FiGithub },
  { name: 'Email', url: `mailto:${email}?subject=Contacto%20desde%20el%20portafolio`, icon: FiMail },
]
