// app/edit-product/[id]/page.tsx
import Sidebar from "@/components/sidebar";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateProduct } from "@/lib/actions/products";
import Link from "next/link";

interface EditProductPageProps {
  params: { id: string };
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const user = await getCurrentUser();
  const product = await prisma.product.findFirst({
    where: { id: params.id, userId: user.id },
  });

  if (!product) return <p>Product not found</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/inventory" />
      <main className="ml-64 p-8">
        <div>
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                  Edit Product
                </h1>
                <p className="text-sm text-gray-500">
                  Edit a product in your inventory.
                </p>
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div className="max-w-2xl">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <form
                className="space-y-6"
                action={async (formData: FormData) => {
                  "use server";
                  await updateProduct(formData);
                }}
              >
                {/* Hidden ID */}
                <input type="hidden" name="id" value={product.id} />

                {/* Product Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Product Name *
                  </label>
                  <input
                    defaultValue={product.name}
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                    placeholder="Enter product name"
                  />
                </div>

                {/* Price & Quantity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="price"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Price *
                    </label>
                    <input
                      defaultValue={Number(product.price)}
                      type="number"
                      id="price"
                      name="price"
                      step="0.01"
                      min="0"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                      placeholder="0.0"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quantity"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Quantity *
                    </label>
                    <input
                      defaultValue={product.quantity}
                      type="number"
                      id="quantity"
                      name="quantity"
                      min="0"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* SKU */}
                <div>
                  <label
                    htmlFor="sku"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    SKU (optional)
                  </label>
                  <input
                    defaultValue={product.sku || ""}
                    type="text"
                    id="sku"
                    name="sku"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                    placeholder="Enter stock keeping unit"
                  />
                </div>

                {/* LowStockAt */}
                <div>
                  <label
                    htmlFor="lowStockAt"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Low stock at *
                  </label>
                  <input
                    defaultValue={product.lowStockAt || ""}
                    type="number"
                    id="lowStockAt"
                    name="lowStockAt"
                    min="0"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                    placeholder="Enter low stock threshold"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-5">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 cursor-pointer"
                  >
                    Update product
                  </button>
                  <Link
                    href="/inventory"
                    className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
