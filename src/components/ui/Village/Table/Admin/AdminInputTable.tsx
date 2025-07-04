"use client";
import Button from "@/components/ui/Navbar/Button";
import React, { Fragment, useEffect, useState } from "react";
import { updateBudgetItem } from "@/action/updateBudgetItem";

const AdminInputTable = ({
  setTable,
  table,
}: {
  setTable: any;
  table: string;
}) => {
  const [tableData, setTableData] = useState<{ data: any }>({ data: {} });
  const [_mainCategory, setMainCategory] = useState<{ data: any[] }>({
    data: [],
  });
  const [_subCategory, setSubCategory] = useState<{ data: any[] }>({
    data: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [updatedItems, setUpdatedItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const [tableResponse, mainCategoryResponse, subCategoryResponse] =
          await Promise.all([
            fetch(`/api/villages/table?tableId=${table}`),
            fetch(`/api/villages/table/mainCategory`),
            fetch(`/api/villages/table/subCategory`),
          ]);

        if (!tableResponse.ok) throw new Error("Failed to fetch table data");
        if (!mainCategoryResponse.ok)
          throw new Error("Failed to fetch main category data");
        if (!subCategoryResponse.ok)
          throw new Error("Failed to fetch sub category data");

        const tableData = await tableResponse.json();
        const mainCategoryData = await mainCategoryResponse.json();
        const subCategoryData = await subCategoryResponse.json();

        setTableData(tableData);
        setMainCategory(mainCategoryData);
        setSubCategory(subCategoryData);
        setIsLoading(false);
      } catch (e) {
        console.error("Error fetching data:", e);
        setIsLoading(false);
      }
    };

    fetchData();
  }, [table]);

  if (isLoading) {
    return <div className="text-center">Loading...</div>;
  }

  const budgetItems =
    tableData.data &&
    typeof tableData.data === "object" &&
    "budgetItems" in tableData.data
      ? Array.isArray(tableData.data.budgetItems)
        ? tableData.data.budgetItems
        : []
      : Array.isArray(tableData.data)
      ? tableData.data
      : [];

  if (budgetItems.length === 0) {
    return <div className="text-center">No data available</div>;
  }

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculatePercentage = (realization: number, budget: number): string => {
    if (budget === 0) return "0%";
    return `${((realization / budget) * 100).toFixed(1)}%`;
  };

  const transformBudgetData = (budgetItems: any[]) => {
    const sections: any[] = [];
    const mainCategories = new Map<string, any[]>();

    // Group items by main category
    budgetItems.forEach((item) => {
      const categoryCode = item.mainCategory.code;
      if (!mainCategories.has(categoryCode)) {
        mainCategories.set(categoryCode, []);
      }
      mainCategories.get(categoryCode)!.push(item);
    });

    // Create sections for each main category
    mainCategories.forEach((items, categoryCode) => {
      const mainCategory = items[0].mainCategory;
      const subCategories = new Map<string, any[]>();

      // Group by subcategory
      items.forEach((item) => {
        const subCatCode = item.subCategory?.code || "other";
        if (!subCategories.has(subCatCode)) {
          subCategories.set(subCatCode, []);
        }
        subCategories.get(subCatCode)!.push(item);
      });

      const sectionData: any[] = [];
      let totalBudget = 0;
      let totalRealization = 0;

      // Process each subcategory
      subCategories.forEach((subItems, _subCatCode) => {
        // Add subcategory header if it exists
        if (subItems[0].subCategory) {
          sectionData.push({
            kode: subItems[0].subCategory.code,
            uraian: subItems[0].subCategory.name,
            anggaran: "",
            realisasi: "",
            persen: "",
            isSubcategory: true,
            item: null,
          });
        }

        // Add items under subcategory
        subItems
          .sort((a, b) => a.orderNumber - b.orderNumber)
          .forEach((item) => {
            totalBudget += Number(item.budgetAmount);
            totalRealization += Number(item.realization);

            sectionData.push({
              kode: item.itemCode || "",
              uraian: `    ${item.description}`,
              anggaran: Number(item.budgetAmount),
              realisasi: Number(item.realization),
              persen: calculatePercentage(
                Number(item.realization),
                Number(item.budgetAmount)
              ),
              isSubcategory: false,
              item: item,
            });
          });
      });

      sections.push({
        no: categoryCode,
        title: mainCategory.name,
        data: sectionData,
        total: {
          summary: `JUMLAH ${mainCategory.name}`,
          anggaran: totalBudget,
          realisasi: totalRealization,
          persen: calculatePercentage(totalRealization, totalBudget),
        },
      });
    });

    return sections.sort((a, b) => a.no.localeCompare(b.no));
  };

  // Update the handleItemChange function to handle formatted currency input
  const handleItemChange = (item: any, field: string, value: string) => {
    // Remove currency symbol and separators
    const numValue = Number(value.replace(/[^\d]/g, ""));

    // Update updatedItems state
    const existingIndex = updatedItems.findIndex((i) => i.id === item.id);

    if (existingIndex >= 0) {
      const updatedItem = { ...updatedItems[existingIndex], [field]: numValue };
      const newUpdatedItems = [...updatedItems];
      newUpdatedItems[existingIndex] = updatedItem;
      setUpdatedItems(newUpdatedItems);
    } else {
      const newItem = { ...item, [field]: numValue };
      setUpdatedItems([...updatedItems, newItem]);
    }

    // Also update the local data to reflect changes immediately
    const updatedBudgetItems = [...budgetItems];
    const budgetItemIndex = updatedBudgetItems.findIndex(
      (i) => i.id === item.id
    );
    if (budgetItemIndex >= 0) {
      updatedBudgetItems[budgetItemIndex] = {
        ...updatedBudgetItems[budgetItemIndex],
        [field === "budgetAmount" ? "budgetAmount" : "realization"]: numValue,
      };
      setTableData({
        ...tableData,
        data: {
          ...tableData.data,
          budgetItems: updatedBudgetItems,
        },
      });
    }
  };

  const anggaranDesa = transformBudgetData(budgetItems);
  const year = tableData.data.year || new Date().getFullYear();
  const villageName = tableData.data.villageName || "Desa";

  return (
    <>
      <div className="my-5 flex gap-3">
        <Button
          className="rounded-md bg-[#0093DD] text-white py-2 px-4 font-semibold flex justify-center items-center w-1/8 cursor-pointer"
          onClick={() => setTable({ table: false, id: "" })}
        >
          <img
            src="/assets/Village/VillageMain/arrowleft.svg"
            className="border-r-2 border-white pr-2"
            alt=""
          />
          <p className="pl-2">Keluar</p>
        </Button>
      </div>

      <table className="w-full text-white rounded-lg overflow-hidden border-collapse">
        <thead className={`bg-[#E27303]`}>
          <tr>
            <th className="border border-white py-1" rowSpan={2}>
              {villageName}
            </th>
            <th className="border border-white py-1" colSpan={5}>
              Anggaran & Realisasi {villageName}
            </th>
          </tr>
          <tr>
            <th className="border border-white py-1" colSpan={5}>
              {year}
            </th>
          </tr>
          <tr>
            <th className="border border-white py-1">Kode Rekening</th>
            <th className="border border-white pl-2 text-left py-1">Uraian</th>
            <th className="border border-white py-1">Anggaran (Rp)</th>
            <th className="border border-white py-1">Realisasi (Rp)</th>
            <th className="border border-white py-1">% Realisasi</th>
          </tr>
        </thead>
        <tbody className="bg-[#E2E8F0] text-black">
          {anggaranDesa.map((section, index) => (
            <Fragment key={index}>
              <tr className="text-center">
                <td className="border border-white py-1">
                  <b>{section.no}</b>
                </td>
                <td
                  className="border text-left border-white pl-2 py-1"
                  colSpan={4}
                >
                  <b>{section.title}</b>
                </td>
              </tr>
              {section.data?.map((data: any, dataIndex: number) => (
                <tr className="text-center" key={dataIndex}>
                  <td className="border border-white py-1">{data.kode}</td>
                  <td className="border border-white text-left pl-2 py-1">
                    {data.uraian}
                  </td>
                  <td className="border border-white py-1">
                    {data.isSubcategory ? (
                      ""
                    ) : (
                      <input
                        type="text"
                        className="w-full px-2 py-1 text-right"
                        value={formatCurrency(data.anggaran)}
                        onChange={(e) =>
                          handleItemChange(
                            data.item,
                            "budgetAmount",
                            e.target.value
                          )
                        }
                      />
                    )}
                  </td>
                  <td className="border border-white py-1">
                    {data.isSubcategory ? (
                      ""
                    ) : (
                      <input
                        type="text"
                        className="w-full px-2 py-1 text-right"
                        value={formatCurrency(data.realisasi)}
                        onChange={(e) =>
                          handleItemChange(
                            data.item,
                            "realization",
                            e.target.value
                          )
                        }
                      />
                    )}
                  </td>
                  <td className="border border-white py-1">
                    {data.isSubcategory
                      ? ""
                      : calculatePercentage(data.realisasi, data.anggaran)}
                  </td>
                </tr>
              ))}
              <tr className="text-center bg-gray-100">
                <td className="border border-white py-1" colSpan={2}>
                  <b>{section.total?.summary}</b>
                </td>
                <td className="border border-white py-1">
                  <b>{formatCurrency(section.total?.anggaran)}</b>
                </td>
                <td className="border border-white py-1">
                  <b>{formatCurrency(section.total?.realisasi)}</b>
                </td>
                <td className="border border-white py-1">
                  <b>{section.total?.persen}</b>
                </td>
              </tr>
            </Fragment>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end items-center gap-3 mt-4">
        <Button
          className="rounded-md bg-blue-500 text-white py-2 px-4 font-semibold flex justify-around items-center cursor-pointer"
          onClick={async () => {
            if (updatedItems.length > 0) {
              console.log("Saving changes:", updatedItems);
              const done = updateBudgetItem(updatedItems);
              if ((await done).success) {
                alert("Changes saved successfully");
                setUpdatedItems([]);
                setTable({ table: false, id: "" });
              }
            } else {
              alert("No changes to save");
            }
          }}
        >
          <p>Simpan</p>
        </Button>
      </div>
    </>
  );
};

export default AdminInputTable;
