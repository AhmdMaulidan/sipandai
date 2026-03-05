"use client";
import Button from "@/components/ui/Navbar/Button";
import Swal from "sweetalert2";
import React, { Fragment, useEffect, useState, useCallback } from "react";
import {
  updateBudgetItemDetails,
  addBudgetItem,
  deleteBudgetItem,
  deleteSubCategoryItems,
  addSubCategory,
  updateSubCategoryName,
} from "@/action/updateBudgetItem";
import { BudgetPeriod } from "@/utils/types";
import LoadingSpinner from "@/components/ui/component/loading";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// ─── Sortable Row Component ─────────────────────────────────────────
function SortableRow({
  id,
  data,
  onItemChange,
  onDeleteRow,
  formatCurrency,
  calculatePercentage,
}: {
  id: string;
  data: any;
  onItemChange: (item: any, field: string, value: string) => void;
  onDeleteRow: (item: any) => void;
  formatCurrency: (n: number) => string;
  calculatePercentage: (r: number, b: number) => string;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : undefined,
  };

  return (
    <tr ref={setNodeRef} style={style} className="text-center bg-white">
      {/* Drag Handle */}
      <td className="border border-white py-1 w-8">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 p-1"
          title="Drag untuk memindahkan"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
            <circle cx="9" cy="5" r="1.5" />
            <circle cx="15" cy="5" r="1.5" />
            <circle cx="9" cy="12" r="1.5" />
            <circle cx="15" cy="12" r="1.5" />
            <circle cx="9" cy="19" r="1.5" />
            <circle cx="15" cy="19" r="1.5" />
          </svg>
        </button>
      </td>

      {/* Kode Rekening */}
      <td className="border border-white py-1">
        <input
          type="text"
          className="w-full px-2 py-1 text-center bg-transparent border-0 focus:bg-white focus:ring-2 focus:ring-[#E27303] rounded transition-all text-sm"
          value={data.kode}
          onChange={(e) => onItemChange(data.item, "itemCode", e.target.value)}
        />
      </td>

      {/* Uraian */}
      <td className="border border-white text-left pl-2 py-1">
        <input
          type="text"
          className="w-full px-2 py-1 text-left bg-transparent border-0 focus:bg-white focus:ring-2 focus:ring-[#E27303] rounded transition-all text-sm"
          value={data.uraian}
          onChange={(e) => onItemChange(data.item, "description", e.target.value)}
        />
      </td>

      {/* Anggaran */}
      <td className="border border-white py-1">
        <input
          type="text"
          className="w-full px-2 py-1 text-right bg-transparent border-0 focus:bg-white focus:ring-2 focus:ring-[#E27303] rounded transition-all text-sm"
          value={formatCurrency(data.anggaran)}
          onChange={(e) => onItemChange(data.item, "budgetAmount", e.target.value)}
        />
      </td>

      {/* Realisasi */}
      <td className="border border-white py-1">
        <input
          type="text"
          className="w-full px-2 py-1 text-right bg-transparent border-0 focus:bg-white focus:ring-2 focus:ring-[#E27303] rounded transition-all text-sm"
          value={formatCurrency(data.realisasi)}
          onChange={(e) => onItemChange(data.item, "realization", e.target.value)}
        />
      </td>

      {/* Persentase */}
      <td className="border border-white py-1 text-sm">
        {calculatePercentage(data.realisasi, data.anggaran)}
      </td>

      {/* Aksi — Delete */}
      <td className="border border-white py-1">
        <button
          onClick={() => onDeleteRow(data.item)}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded p-1 transition-all cursor-pointer"
          title="Hapus baris"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
        </button>
      </td>
    </tr>
  );
}

// ─── Main Component ──────────────────────────────────────────────────
const AdminTemplateTable = ({
  table,
  setEditMode,
  onSaved,
}: {
  table: BudgetPeriod;
  setEditMode: (mode: boolean) => void;
  onSaved?: () => Promise<void>;
}) => {
  const [tableData, setTableData] = useState<{ data: any }>({ data: table });
  const [isLoading, setIsLoading] = useState(true);
  const [updatedItems, setUpdatedItems] = useState<any[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setTableData({ data: table });
        setIsLoading(false);
      } catch (e) {
        console.error("Error:", e);
        setIsLoading(false);
      }
    };
    fetchData();
  }, [table]);

  if (isLoading) return <LoadingSpinner />;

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

  // ─── Data Transformation ───────────────────────────────────────────
  // Groups budget items by mainCategory → subCategory
  // Each section has subcategory groups, each with their own items
  const transformBudgetData = (budgetItems: any[]) => {
    const sections: any[] = [];
    const mainCategories = new Map<string, any[]>();

    budgetItems.forEach((item) => {
      const categoryCode = item.mainCategory.code;
      if (!mainCategories.has(categoryCode)) {
        mainCategories.set(categoryCode, []);
      }
      mainCategories.get(categoryCode)!.push(item);
    });

    mainCategories.forEach((items, categoryCode) => {
      const mainCategory = items[0].mainCategory;
      const subCategoryGroups: any[] = [];

      // Group by subcategory
      const subCatMap = new Map<string, any[]>();
      items.forEach((item) => {
        const key = item.subCategory?.code || "other";
        if (!subCatMap.has(key)) subCatMap.set(key, []);
        subCatMap.get(key)!.push(item);
      });

      let totalBudget = 0;
      let totalRealization = 0;

      subCatMap.forEach((subItems, _subCode) => {
        const subCat = subItems[0].subCategory;
        const itemRows = subItems.map((item: any) => {
          totalBudget += Number(item.budgetAmount);
          totalRealization += Number(item.realization);
          return {
            id: item.id,
            kode: item.itemCode || "",
            uraian: item.description,
            anggaran: Number(item.budgetAmount),
            realisasi: Number(item.realization),
            persen: calculatePercentage(Number(item.realization), Number(item.budgetAmount)),
            item: item,
          };
        });

        subCategoryGroups.push({
          subCategoryId: subCat?.id || null,
          subCategoryCode: subCat?.code || "",
          subCategoryName: subCat?.name || "",
          items: itemRows,
        });
      });

      // Sort subcategory groups by code
      subCategoryGroups.sort((a, b) => a.subCategoryCode.localeCompare(b.subCategoryCode));

      sections.push({
        no: categoryCode,
        title: mainCategory.name,
        mainCategoryId: mainCategory.id,
        subCategoryGroups,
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

  // ─── Handlers ──────────────────────────────────────────────────────
  const handleItemChange = (item: any, field: string, value: string) => {
    const isTextField = field === "itemCode" || field === "description";
    const newValue = isTextField ? value : Number(value.replace(/[^\d]/g, ""));

    const existingIndex = updatedItems.findIndex((i) => i.id === item.id);
    if (existingIndex >= 0) {
      const newUpdatedItems = [...updatedItems];
      newUpdatedItems[existingIndex] = { ...newUpdatedItems[existingIndex], [field]: newValue };
      setUpdatedItems(newUpdatedItems);
    } else {
      setUpdatedItems([...updatedItems, { ...item, [field]: newValue }]);
    }

    // Update local data for immediate feedback
    const updatedBudgetItems = [...budgetItems];
    const idx = updatedBudgetItems.findIndex((i) => i.id === item.id);
    if (idx >= 0) {
      updatedBudgetItems[idx] = { ...updatedBudgetItems[idx], [field]: newValue };
      setTableData({ ...tableData, data: { ...tableData.data, budgetItems: updatedBudgetItems } });
    }
  };

  const handleAddRow = async (section: any, subGroup: any) => {
    const subCategoryId = subGroup.subCategoryId;
    const mainCategoryId = section.mainCategoryId;
    const budgetPeriodId = tableData.data.id;

    // Generate next item code based on subcategory code
    const existingCodes = subGroup.items.map((d: any) => d.kode).filter(Boolean);
    let nextCode = `${subGroup.subCategoryCode}.new`;
    if (existingCodes.length > 0) {
      const lastCode = existingCodes[existingCodes.length - 1];
      const parts = lastCode.split(".");
      if (parts.length >= 2) {
        const lastNum = parseInt(parts[parts.length - 1]);
        if (!isNaN(lastNum)) {
          parts[parts.length - 1] = String(lastNum + 1);
          nextCode = parts.join(".");
        }
      }
    }

    try {
      const result = await addBudgetItem({
        budgetPeriodId,
        mainCategoryId,
        subCategoryId,
        itemCode: nextCode,
        description: "Uraian Baru",
      });

      if (result.success && result.data) {
        const newBudgetItems = [...budgetItems, result.data];
        setTableData({ ...tableData, data: { ...tableData.data, budgetItems: newBudgetItems } });
        Swal.fire({ icon: "success", title: "Berhasil", text: "Baris baru ditambahkan", timer: 1000, showConfirmButton: false });
      } else {
        Swal.fire({ icon: "error", title: "Gagal", text: result.error || "Gagal menambahkan baris" });
      }
    } catch (error) {
      console.error("Error adding row:", error);
      Swal.fire({ icon: "error", title: "Error", text: "Terjadi kesalahan" });
    }
  };

  const handleAddSubCategory = async (section: any) => {
    const mainCategoryId = section.mainCategoryId;
    const budgetPeriodId = tableData.data.id;

    // Determine next subcategory code
    const existingSubCodes = section.subCategoryGroups
      .map((sg: any) => sg.subCategoryCode)
      .filter(Boolean);
    let nextSubNum = 1;
    if (existingSubCodes.length > 0) {
      const nums = existingSubCodes
        .map((c: string) => {
          const parts = c.split(".");
          return parseInt(parts[parts.length - 1]);
        })
        .filter((n: number) => !isNaN(n));
      nextSubNum = Math.max(...nums) + 1;
    }
    const newSubCode = `${section.no}.${nextSubNum}`;

    try {
      // Create a proper SubCategory record + first budget item
      const result = await addSubCategory({
        code: newSubCode,
        name: `Sub Bab ${newSubCode}`,
        mainCategoryId,
        budgetPeriodId,
      });

      if (result.success && result.data) {
        const newBudgetItems = [...budgetItems, result.data];
        setTableData({ ...tableData, data: { ...tableData.data, budgetItems: newBudgetItems } });
        Swal.fire({ icon: "success", title: "Berhasil", text: `Sub bab ${newSubCode} ditambahkan`, timer: 1000, showConfirmButton: false });
      } else {
        Swal.fire({ icon: "error", title: "Gagal", text: result.error || "Gagal menambah sub bab" });
      }
    } catch (error) {
      console.error("Error adding subcategory:", error);
      Swal.fire({ icon: "error", title: "Error", text: "Terjadi kesalahan" });
    }
  };

  const handleDeleteRow = async (item: any) => {
    const result = await Swal.fire({
      title: "Hapus baris ini?",
      text: `Hapus "${item.description}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6B7280",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      const deleteResult = await deleteBudgetItem(item.id);
      if (deleteResult.success) {
        const newBudgetItems = budgetItems.filter((i: any) => i.id !== item.id);
        setTableData({ ...tableData, data: { ...tableData.data, budgetItems: newBudgetItems } });
        setUpdatedItems(updatedItems.filter((i) => i.id !== item.id));
      } else {
        Swal.fire({ icon: "error", title: "Gagal", text: "Gagal menghapus baris" });
      }
    }
  };

  const handleDeleteSubCategory = async (section: any, subGroup: any) => {
    if (!subGroup.subCategoryId) {
      // For items without a real subcategory, delete them one by one
      const result = await Swal.fire({
        title: `Hapus sub bab ${subGroup.subCategoryCode}?`,
        text: `Semua ${subGroup.items.length} item di bawahnya akan dihapus.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6B7280",
        confirmButtonText: "Ya, hapus!",
        cancelButtonText: "Batal",
      });

      if (result.isConfirmed) {
        try {
          for (const row of subGroup.items) {
            await deleteBudgetItem(row.item.id);
          }
          const itemIds = new Set(subGroup.items.map((r: any) => r.item.id));
          const newBudgetItems = budgetItems.filter((i: any) => !itemIds.has(i.id));
          setTableData({ ...tableData, data: { ...tableData.data, budgetItems: newBudgetItems } });
          Swal.fire({ icon: "success", title: "Berhasil", text: "Sub bab berhasil dihapus", timer: 1000, showConfirmButton: false });
        } catch {
          Swal.fire({ icon: "error", title: "Gagal", text: "Gagal menghapus sub bab" });
        }
      }
      return;
    }

    const result = await Swal.fire({
      title: `Hapus sub bab ${subGroup.subCategoryCode}?`,
      text: `"${subGroup.subCategoryName}" dan semua ${subGroup.items.length} item di bawahnya akan dihapus.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6B7280",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      const deleteResult = await deleteSubCategoryItems({
        budgetPeriodId: tableData.data.id,
        subCategoryId: subGroup.subCategoryId,
      });
      if (deleteResult.success) {
        const newBudgetItems = budgetItems.filter(
          (i: any) => i.subCategory?.id !== subGroup.subCategoryId
        );
        setTableData({ ...tableData, data: { ...tableData.data, budgetItems: newBudgetItems } });
        Swal.fire({ icon: "success", title: "Berhasil", text: "Sub bab berhasil dihapus", timer: 1000, showConfirmButton: false });
      } else {
        Swal.fire({ icon: "error", title: "Gagal", text: "Gagal menghapus sub bab" });
      }
    }
  };

  // ─── Drag & Drop Handler ───────────────────────────────────────────
  const handleDragEnd = (event: DragEndEvent, section: any, subGroup: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = subGroup.items.findIndex((i: any) => i.id === active.id);
    const newIndex = subGroup.items.findIndex((i: any) => i.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    // Reorder the items
    const reorderedItems = arrayMove(subGroup.items, oldIndex, newIndex);

    // Auto-renumber kode rekening within subcategory
    const baseCode = subGroup.subCategoryCode;
    const allItemsToTrack: any[] = [];

    reorderedItems.forEach((row: any, idx: number) => {
      const newCode = `${baseCode}.${idx + 1}`;
      row.kode = newCode;
      row.item = { ...row.item, itemCode: newCode };
      allItemsToTrack.push({ ...row.item });
    });

    // Replace all tracked items for this subcategory in updatedItems
    setUpdatedItems((prev) => {
      const subGroupIds = new Set(reorderedItems.map((r: any) => r.item.id));
      const filtered = prev.filter((u) => !subGroupIds.has(u.id));
      return [...filtered, ...allItemsToTrack];
    });

    // Rebuild budget items array with the new order
    // Get IDs of items in this subcategory group in the NEW order
    const reorderedIds = reorderedItems.map((r: any) => r.item.id);
    const subGroupIdSet = new Set(reorderedIds);

    // Get all budget items NOT in this subcategory group (preserve their order)
    const otherItems = budgetItems.filter((bi: any) => !subGroupIdSet.has(bi.id));

    // Find where the first item of this subcategory was in the original array
    const firstOriginalIndex = budgetItems.findIndex((bi: any) => subGroupIdSet.has(bi.id));

    // Build the reordered budget items for this subcategory with updated itemCodes
    const reorderedBudgetItems = reorderedItems.map((row: any) => {
      const original = budgetItems.find((bi: any) => bi.id === row.item.id);
      return { ...original, itemCode: row.kode };
    });

    // Reconstruct the full array: items before + reordered subcategory + items after
    const itemsBefore = budgetItems.slice(0, firstOriginalIndex).filter((bi: any) => !subGroupIdSet.has(bi.id));
    const itemsAfter = budgetItems.slice(firstOriginalIndex).filter((bi: any) => !subGroupIdSet.has(bi.id));
    const newBudgetItems = [...itemsBefore, ...reorderedBudgetItems, ...itemsAfter];

    setTableData({ ...tableData, data: { ...tableData.data, budgetItems: newBudgetItems } });
  };

  // ─── Check if a kode is a subcategory code (exactly 2 segments like 4.1) ─
  const isSubCategoryCode = (kode: string): boolean => {
    const parts = kode.split(".");
    return parts.length === 2 && parts.every((p) => /^\d+$/.test(p));
  };

  // ─── Render ────────────────────────────────────────────────────────
  const anggaranDesa = transformBudgetData(budgetItems);
  const year = tableData.data.year || new Date().getFullYear();
  const villageName = tableData.data.villageName || "Desa";

  return (
    <>
      <table className="w-full text-white rounded-lg overflow-hidden border-collapse">
        <thead className="bg-[#E27303]">
          <tr>
            <th className="border border-white py-1 w-8" rowSpan={3}></th>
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
            <th className="border border-white py-1 w-28">Kode Rekening</th>
            <th className="border border-white pl-2 text-left py-1">Uraian</th>
            <th className="border border-white py-1 w-36">Anggaran (Rp)</th>
            <th className="border border-white py-1 w-36">Realisasi (Rp)</th>
            <th className="border border-white py-1 w-24">% Realisasi</th>
            <th className="border border-white py-1 w-16">Aksi</th>
          </tr>
        </thead>
        <tbody className="bg-[#E2E8F0] text-black">
          {anggaranDesa.map((section, sectionIndex) => (
            <Fragment key={sectionIndex}>
              {/* ─── Main Category Row — Bold, Non-editable ─── */}
              <tr className="text-center bg-[#CBD5E1]">
                <td className="border border-white py-1"></td>
                <td className="border border-white py-1">
                  <b>{section.no}</b>
                </td>
                <td className="border text-left border-white pl-2 py-1" colSpan={4}>
                  <b>{section.title}</b>
                </td>
                <td className="border border-white py-1"></td>
              </tr>

              {/* ─── Subcategory Groups ─── */}
              {section.subCategoryGroups.map((subGroup: any, sgIndex: number) => (
                <Fragment key={sgIndex}>
                  {/* Subcategory Header — Bold */}
                  {subGroup.subCategoryCode && (
                    <tr className="text-center bg-[#D4DCE6]">
                      <td className="border border-white py-1"></td>
                      <td className="border border-white py-1">
                        <b className="text-gray-700">{subGroup.subCategoryCode}</b>
                      </td>
                      <td className="border text-left border-white pl-2 py-1" colSpan={4}>
                        <input
                          type="text"
                          className="w-full px-2 py-1 text-left bg-transparent border-0 focus:bg-white focus:ring-2 focus:ring-[#E27303] rounded transition-all text-sm font-bold text-gray-700"
                          defaultValue={subGroup.subCategoryName}
                          onBlur={async (e) => {
                            const newName = e.target.value.trim();
                            if (newName && newName !== subGroup.subCategoryName && subGroup.subCategoryId) {
                              const result = await updateSubCategoryName({ subCategoryId: subGroup.subCategoryId, name: newName });
                              if (result.success) {
                                // Update local state
                                const updatedBudgetItems = budgetItems.map((bi: any) => {
                                  if (bi.subCategory?.id === subGroup.subCategoryId) {
                                    return { ...bi, subCategory: { ...bi.subCategory, name: newName } };
                                  }
                                  return bi;
                                });
                                setTableData({ ...tableData, data: { ...tableData.data, budgetItems: updatedBudgetItems } });
                              }
                            }
                          }}
                        />
                      </td>
                      <td className="border border-white py-1">
                        <button
                          onClick={() => handleDeleteSubCategory(section, subGroup)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded p-1 transition-all cursor-pointer"
                          title={`Hapus sub bab ${subGroup.subCategoryCode}`}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  )}

                  {/* Draggable Items within Subcategory */}
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={(event) => handleDragEnd(event, section, subGroup)}
                  >
                    <SortableContext
                      items={subGroup.items.map((r: any) => r.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      {subGroup.items.map((row: any) => (
                        <SortableRow
                          key={row.id}
                          id={row.id}
                          data={row}
                          onItemChange={handleItemChange}
                          onDeleteRow={handleDeleteRow}
                          formatCurrency={formatCurrency}
                          calculatePercentage={calculatePercentage}
                        />
                      ))}
                    </SortableContext>
                  </DndContext>

                  {/* + Tambah Uraian — per subcategory */}
                  <tr className="text-center">
                    <td className="border border-white py-1" colSpan={8}>
                      <button
                        onClick={() => handleAddRow(section, subGroup)}
                        className="flex items-center justify-center gap-1.5 mx-auto px-4 py-1.5 text-sm text-[#E27303] hover:bg-orange-50 rounded-lg transition-all cursor-pointer font-medium"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Tambah Uraian
                      </button>
                    </td>
                  </tr>
                </Fragment>
              ))}

              {/* + Tambah Sub Bab — per main category */}
              <tr className="text-center">
                <td className="border border-white py-1" colSpan={8}>
                  <button
                    onClick={() => handleAddSubCategory(section)}
                    className="flex items-center justify-center gap-1.5 mx-auto px-4 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer font-medium"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Tambah Sub Bab
                  </button>
                </td>
              </tr>

              {/* Total Row */}
              <tr className="text-center bg-gray-100">
                <td className="border border-white py-1"></td>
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
                <td className="border border-white py-1"></td>
              </tr>
            </Fragment>
          ))}
        </tbody>
      </table>

      {/* Save / Cancel Buttons */}
      <div className="flex justify-end items-center gap-3 mt-4">
        <Button
          className="rounded-md bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 font-semibold flex justify-around items-center cursor-pointer"
          onClick={() => setEditMode(false)}
        >
          <p>Batal</p>
        </Button>
        <Button
          className="rounded-md bg-[#E27303] hover:bg-[#C25A00] text-white py-2 px-4 font-semibold flex justify-around items-center cursor-pointer"
          onClick={async () => {
            if (updatedItems.length > 0) {
              const result = await Swal.fire({
                title: "Simpan perubahan?",
                text: "Semua perubahan kode rekening, uraian, anggaran, dan realisasi akan disimpan.",
                icon: "question",
                showCancelButton: true,
                showLoaderOnConfirm: true,
                confirmButtonColor: "#E27303",
                cancelButtonColor: "#6B7280",
                confirmButtonText: "Ya, simpan!",
                cancelButtonText: "Batal",
              });
              if (result.isConfirmed) {
                // Sanitize: only pass fields that Prisma expects
                const sanitizedItems = updatedItems.map((item) => ({
                  id: item.id,
                  itemCode: item.itemCode,
                  description: item.description,
                  budgetAmount: Number(item.budgetAmount) || 0,
                  realization: Number(item.realization) || 0,
                }));
                const done = await updateBudgetItemDetails(sanitizedItems);
                if (done.success) {
                  Swal.fire({ icon: "success", title: "Berhasil", text: "Perubahan berhasil disimpan", timer: 1500, showConfirmButton: false });
                  setUpdatedItems([]);
                  await onSaved?.();
                  setEditMode(false);
                } else {
                  Swal.fire({ icon: "error", title: "Gagal", text: "Gagal menyimpan perubahan. Silakan coba lagi." });
                }
              }
            } else {
              Swal.fire({ icon: "info", title: "Info", text: "Tidak ada perubahan yang disimpan." });
            }
          }}
        >
          <p>Simpan</p>
        </Button>
      </div>
    </>
  );
};

export default AdminTemplateTable;
