"use client"

export function ApprovalTimeline() {
  return (
    <div className="w-full overflow-hidden">
      <div className="flex flex-col md:flex-row gap-6 md:items-start">
        {/* Step 1 - Requestor */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
            <div className="h-1 flex-grow bg-gray-200 ml-2 hidden md:block"></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className="text-sm font-medium text-blue-600">Requestor</h4>
            <p className="text-xs text-gray-500 mt-1">Create and submit purchase requisition</p>
            <div className="mt-1 flex items-center text-xs text-blue-600">
              <span className="mr-1">⏱</span>
              <span>In progress</span>
            </div>
          </div>
        </div>

        {/* Step 2 - Department Manager */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center">
              <span className="text-white text-xs">2</span>
            </div>
            <div className="h-1 flex-grow bg-gray-200 ml-2 hidden md:block"></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className="text-sm font-medium text-gray-600">Department Manager</h4>
            <p className="text-xs text-gray-500 mt-1">First level approval</p>
          </div>
        </div>

        {/* Step 3 - Finance Review */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center">
              <span className="text-white text-xs">3</span>
            </div>
            <div className="h-1 flex-grow bg-gray-200 ml-2 hidden md:block"></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className="text-sm font-medium text-gray-600">Finance Review</h4>
            <p className="text-xs text-gray-500 mt-1">Budget verification and coding</p>
          </div>
        </div>

        {/* Step 4 - Procurement */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center">
              <span className="text-white text-xs">4</span>
            </div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className="text-sm font-medium text-gray-600">Procurement</h4>
            <p className="text-xs text-gray-500 mt-1">Final approval and purchase order creation</p>
          </div>
        </div>
      </div>
    </div>
  )
} 