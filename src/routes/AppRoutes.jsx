import { Routes, Route } from 'react-router-dom'
import Layout from '../components/Layout'

// Loads every page file. A page that is still empty shows a placeholder
// instead of breaking the build.
const pages = import.meta.glob('../pages/*.jsx', { eager: true })

const routes = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/destinations', 'Destinations'],
    ['/destinations/:id', 'DestinationDetails'],
    ['/packages', 'TourPackages'],
    ['/packages/:id', 'PackageDetails'],
    ['/hotels', 'Hotels'],
    ['/gallery', 'Gallery'],
    ['/contact', 'Contact'],
    ['/login', 'Login'],
    ['/register', 'Register'],
    ['/my-bookings', 'MyBookings'],
]

function pageElement(name) {
    const Page = pages[`../pages/${name}.jsx`]?.default
    return Page ? <Page /> : <h1 style={{ padding: 48, textAlign: 'center' }}>{name} page coming soon</h1>
}

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<Layout />}>
                {routes.map(([path, name]) => (
                    <Route key={path} path={path} element={pageElement(name)} />
                ))}
                <Route path="*" element={<h1 style={{ padding: 48, textAlign: 'center' }}>Page not found</h1>} />
            </Route>
        </Routes>
    )
}
