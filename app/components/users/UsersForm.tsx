import { Form } from "react-router";

export function UsersForm() {
  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
      <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4">
        <h2 className="text-xl font-semibold text-white">Add New User</h2>
      </div>
      <div className="p-6">
        <Form method="post" className="flex flex-row gap-4 items-end">
          <div className="flex flex-col flex-1">
            <label
              htmlFor="age"
              className="flex text-sm font-medium text-gray-700 mb-2"
            >
              Age
            </label>
            <input
              type="number"
              id="age"
              name="age"
              required
              min="1"
              className="flex w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              placeholder="Enter age"
            />
          </div>
          <div className="flex flex-col flex-1">
            <label
              htmlFor="password"
              className="flex text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              type="text"
              id="password"
              name="password"
              required
              className="flex w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            className="flex px-8 py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 active:bg-green-800 transition-all shadow-md hover:shadow-lg"
          >
            Add User
          </button>
        </Form>
      </div>
    </div>
  );
}
