import { Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import ComingSoon from './ComingSoon';

// Admin shell with placeholder pages. Sign-in arrives in M2, real data in M4.
const AdminApp = () => (
	<Routes>
		<Route element={<AdminLayout />}>
			<Route index element={<ComingSoon title="Dashboard" />} />
			<Route path="add-car" element={<ComingSoon title="Add car" />} />
			<Route path="manage-cars" element={<ComingSoon title="Manage cars" />} />
			<Route
				path="manage-bookings"
				element={<ComingSoon title="Manage bookings" />}
			/>
			<Route path="*" element={<Navigate to="/admin" replace />} />
		</Route>
	</Routes>
);

export default AdminApp;
