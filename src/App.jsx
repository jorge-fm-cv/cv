import DownloadButton from './components/DownloadButton.jsx'
import Topbar from './components/Topbar.jsx'
import ProfileIntro from './components/ProfileIntro.jsx'
import Sidebar from './components/Sidebar.jsx'
import Experience from './components/Experience.jsx'
import Courses from './components/Courses.jsx'

export default function App(){

    return(
        <>
            <DownloadButton />

            <main className="document" aria-label="Curriculum vitae de Jorge Francisco Miguel">
                <section className="page first-page">
                <Topbar />
                <ProfileIntro />

                <div className="content-grid">
                    <Sidebar />
                    <Experience />
                </div>
                <Courses />
                </section>
            </main>
        </>
    )
}