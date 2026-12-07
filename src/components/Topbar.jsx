import {contact} from '../data/cv.js'

export default function Topbar() {

    return (
        <header className="topbar" arial-label="Datos de contacto">
            <a href={'mailto:${contact.email}'}>{contact.email}</a>
            <a href={'tel:${contact.phoneHref}'}>{contact.phone}</a>
            <span>{contact.location}</span>
        </header>
    )
}