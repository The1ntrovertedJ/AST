import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import App from './App.jsx';
import Loader from './components/Loader.jsx';
import './index.css';

// The admin area is its own chunk: customers never download it.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

createRoot(document.getElementById('root')).render(
	<BrowserRouter>
		<Routes>
			<Route
				path="/admin/*"
				element={
					<Suspense fallback={<Loader />}>
						<AdminApp />
					</Suspense>
				}
			/>
			<Route path="/*" element={<App />} />
		</Routes>
	</BrowserRouter>,
);

export default AdminApp;
