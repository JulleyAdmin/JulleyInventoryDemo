import Link from "next/link"

export function BasicSidebar() {
  return (
    <div className="w-64 bg-gray-100 h-screen p-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold">Julley Inventory</h2>
      </div>

      <nav>
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Inventory</h3>
          <ul className="space-y-1">
            <li>
              <Link href="/inventory" className="block p-2 rounded hover:bg-gray-200">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/inventory/overall-stock" className="block p-2 rounded hover:bg-gray-200">
                Overall Stock
              </Link>
            </li>
            <li>
              <Link href="/inventory/transfers" className="block p-2 rounded hover:bg-gray-200 bg-gray-200 font-medium">
                Transfers
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-2">Settings</h3>
          <ul className="space-y-1">
            <li>
              <Link href="/settings" className="block p-2 rounded hover:bg-gray-200">
                General Settings
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  )
}
