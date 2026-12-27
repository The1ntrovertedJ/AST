import { Link, NavLink, Outlet } from 'react-router-dom';
import { assets } from '../assets/assets';

const links = [
	{ name: 'Dashboard', path: '/admin', end: true },
	{ name: 'Add car', path: '/admin/add-car' },
	{ name: 'Manage cars', path: '/admin/manage-cars' },
	{ name: 'Manage bookings', path: '/admin/manage-bookings' },
];

const AdminLayout = () => (
	<div className="flex min-h-screen flex-col md:flex-row">
		<aside className="shrink-0 border-b border-borderColor md:w-60 md:border-r md:border-b-0">
			<div className="flex items-center justify-between px-6 py-4 md:block">
				<Link to="/admin">
					<img src={assets.logo} alt="AST Car Rental" className="h-8" />
				</Link>
				<Link
					to="/"
					className="text-sm text-muted hover:underline md:mt-3 md:block"
				>
					View site
				</Link>
			</div>

			<nav
				aria-label="Admin"
				className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0"
			>
				{links.map(({ name, path, end }) => (
					<NavLink
						key={path}
						to={path}
						end={end}
						className={({ isActive }) =>
							`rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors ${isActive ? 'bg-primary-soft font-medium text-primary' : 'text-muted hover:bg-light'}`
						}
					>
						{name}
					</NavLink>
				))}
			</nav>
		</aside>

		<main className="min-w-0 flex-1 px-6 py-8 md:px-10">
			<Outlet />
		</main>
	</div>
);

export default AdminLayout;
