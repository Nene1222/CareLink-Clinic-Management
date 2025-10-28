import { Header } from "../../components/header"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Badge } from "../../components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs"
import { Package, AlertTriangle, TrendingDown, Plus, PlusCircle } from "lucide-react"

const medicineData = [
	{
		id: 1,
		name: "Paracetamol 500mg",
		group: "Pain Relief",
		stock: 450,
		minStock: 200,
		expiry: "2026-08-15",
		status: "Available",
	},
	{
		id: 2,
		name: "Amoxicillin 250mg",
		group: "Antibiotic",
		stock: 85,
		minStock: 100,
		expiry: "2025-12-20",
		status: "Low Stock",
	},
	{
		id: 3,
		name: "Ibuprofen 400mg",
		group: "Pain Relief",
		stock: 320,
		minStock: 150,
		expiry: "2026-03-10",
		status: "Available",
	},
	{
		id: 4,
		name: "Metformin 500mg",
		group: "Diabetes",
		stock: 45,
		minStock: 80,
		expiry: "2025-11-05",
		status: "Critical",
	},
	{
		id: 5,
		name: "Omeprazole 20mg",
		group: "Gastric",
		stock: 180,
		minStock: 100,
		expiry: "2026-06-30",
		status: "Available",
	},
	{
		id: 6,
		name: "Aspirin 75mg",
		group: "Cardiovascular",
		stock: 95,
		minStock: 120,
		expiry: "2025-10-18",
		status: "Low Stock",
	},
	{
		id: 7,
		name: "Cetirizine 10mg",
		group: "Allergy",
		stock: 210,
		minStock: 100,
		expiry: "2026-09-25",
		status: "Available",
	},
	{
		id: 8,
		name: "Atorvastatin 10mg",
		group: "Cardiovascular",
		stock: 30,
		minStock: 60,
		expiry: "2025-12-31",
		status: "Critical",
	},
]

const medicineGroups = [
	{
		name: "Pain Relief",
		medicines: ["Paracetamol 500mg", "Ibuprofen 400mg"],
		totalStock: 770,
	},
	{
		name: "Antibiotics",
		medicines: ["Amoxicillin 250mg"],
		totalStock: 85,
	},
	{
		name: "Cardiovascular",
		medicines: ["Aspirin 75mg", "Atorvastatin 10mg"],
		totalStock: 125,
	},
	// Add more groups as needed
]

const shortageItems = medicineData.filter((item) => item.stock < item.minStock)

export default function InventoryPage() {
	return (
		<div className="flex-1 overflow-auto">
			<Header title="Pharmacy Inventory" subtitle="Manage and monitor medicine stock" />

			<div className="p-6">
				<Tabs defaultValue="available" className="space-y-4">
					<TabsList>
						<TabsTrigger value="available">Medicine Available</TabsTrigger>
						<TabsTrigger value="groups">Medicine Groups</TabsTrigger>
						<TabsTrigger value="shortage">Medicine Shortage</TabsTrigger>
					</TabsList>

					<TabsContent value="available" className="space-y-4">
						<div className="flex justify-between items-center">
							<h2 className="text-xl font-semibold">Available Medicines</h2>
							<Button className="bg-primary">
								<PlusCircle className="h-4 w-4 mr-2" />
								Add New Medicine
							</Button>
						</div>

						<Card>
							<CardContent className="p-0">
								<table className="w-full">
									<thead>
										<tr className="border-b">
											<th className="text-left py-3 px-4">Medicine Name</th>
											<th className="text-left py-3 px-4">Group</th>
											<th className="text-left py-3 px-4">Stock</th>
											<th className="text-left py-3 px-4">Expiry Date</th>
											<th className="text-left py-3 px-4">Status</th>
										</tr>
									</thead>
									<tbody>
										{medicineData.map((medicine) => (
											<tr key={medicine.id} className="border-b hover:bg-muted/50">
												<td className="py-3 px-4 font-medium">{medicine.name}</td>
												<td className="py-3 px-4">{medicine.group}</td>
												<td className="py-3 px-4">{medicine.stock}</td>
												<td className="py-3 px-4">{medicine.expiry}</td>
												<td className="py-3 px-4">
													<Badge
														variant={
															medicine.stock < medicine.minStock ? "destructive" : "default"
														}
													>
														{medicine.stock < medicine.minStock ? "Low Stock" : "Available"}
													</Badge>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent value="groups" className="space-y-4">
						<h2 className="text-xl font-semibold">Medicine Groups</h2>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
							{medicineGroups.map((group, index) => (
								<Card key={index}>
									<CardHeader>
										<CardTitle>{group.name}</CardTitle>
									</CardHeader>
									<CardContent>
										<div className="space-y-2">
											<div className="text-sm text-muted-foreground">
												Total Medicines: {group.medicines.length}
											</div>
											<div className="text-sm text-muted-foreground">
												Total Stock: {group.totalStock} units
											</div>
											<div className="mt-4">
												<h4 className="text-sm font-medium mb-2">Medicines:</h4>
												<ul className="text-sm space-y-1">
													{group.medicines.map((medicine, idx) => (
														<li key={idx} className="text-muted-foreground">
															• {medicine}
														</li>
													))}
												</ul>
											</div>
										</div>
									</CardContent>
								</Card>
							))}
						</div>
					</TabsContent>

					<TabsContent value="shortage" className="space-y-4">
						<div className="flex justify-between items-center">
							<h2 className="text-xl font-semibold">Shortage Alert</h2>
							<Button variant="destructive">
								<AlertTriangle className="h-4 w-4 mr-2" />
								Generate Order List
							</Button>
						</div>

						<Card>
							<CardContent className="p-0">
								<table className="w-full">
									<thead>
										<tr className="border-b">
											<th className="text-left py-3 px-4">Medicine Name</th>
											<th className="text-left py-3 px-4">Current Stock</th>
											<th className="text-left py-3 px-4">Minimum Required</th>
											<th className="text-left py-3 px-4">Shortage</th>
											<th className="text-left py-3 px-4">Status</th>
										</tr>
									</thead>
									<tbody>
										{shortageItems.map((item) => (
											<tr key={item.id} className="border-b hover:bg-muted/50">
												<td className="py-3 px-4 font-medium">{item.name}</td>
												<td className="py-3 px-4 text-destructive font-medium">{item.stock}</td>
												<td className="py-3 px-4">{item.minStock}</td>
												<td className="py-3 px-4 text-destructive font-medium">
													{item.minStock - item.stock}
												</td>
												<td className="py-3 px-4">
													<Badge variant="destructive">Reorder Required</Badge>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</CardContent>
						</Card>
					</TabsContent>
				</Tabs>
			</div>
		</div>
	)
}
