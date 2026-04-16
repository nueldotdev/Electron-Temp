import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./app/pages/HomePage";
import { NotFound } from "./app/pages/NotFound";

export default function App() {
	return (
		<Router>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</Router>
	)
}
