import { Village } from "@prisma/client";
import React, { Fragment, useEffect, useState } from "react";

// Define types for the budget data structure
interface BudgetItem {
  id: string;
  orderNumber: number;
  itemCode: string | null;
  description: string;
  budgetAmount: number;
  realization: number;
  mainCategory: {
    id: string;
    code: string;
    name: string;
  };
  subCategory?: {
    id: string;
    code: string;
    name: string;
  } | null;
}

interface BudgetPeriod {
  id: string;
  periodName: string;
  year: number;
  month: number | null;
  isActive: boolean;
  budgetItems: BudgetItem[];
}

interface BudgetSection {
  no: string;
  title: string;
  data?: {
    kode: string;
    uraian: string;
    anggaran: string;
    realisasi: string;
    persen: string;
  }[];
  total?: {
    summary: string;
    anggaran: string;
    realisasi: string;
    persen: string;
  };
}

export default function BudgetTable({  
  role,
  month, 
  year, 
  village 
}: { 
  role: string;
  month: number;
  year: number;
  village: Village;
}) {
  const [budgetData, setBudgetData] = useState<BudgetPeriod | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBudgetData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `/api/villages/table?id=${village.id}&year=${year}&month=${month}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch budget data');
        }
        
        const result = await response.json();
        setBudgetData(result.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchBudgetData();
  }, [village.id, year, month]);

  // Helper function to format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Helper function to calculate percentage
  const calculatePercentage = (realization: number, budget: number): string => {
    if (budget === 0) return '0%';
    return `${((realization / budget) * 100).toFixed(1)}%`;
  };

 // Modified transformBudgetData function
  const transformBudgetData = (budgetPeriod: BudgetPeriod): BudgetSection[] => {
    const sections: BudgetSection[] = [];
    const mainCategories = new Map<string, BudgetItem[]>();

    // Group items by main category
    budgetPeriod.budgetItems.forEach(item => {
      const categoryCode = item.mainCategory.code;
      if (!mainCategories.has(categoryCode)) {
        mainCategories.set(categoryCode, []);
      }
      mainCategories.get(categoryCode)!.push(item);
    });

    // Create sections for each main category
    mainCategories.forEach((items, categoryCode) => {
      const mainCategory = items[0].mainCategory;
      const subCategories = new Map<string, BudgetItem[]>();
      
      // Group by subcategory
      items.forEach(item => {
        const subCatCode = item.subCategory?.code || 'other';
        if (!subCategories.has(subCatCode)) {
          subCategories.set(subCatCode, []);
        }
        subCategories.get(subCatCode)!.push(item);
      });

      const sectionData: BudgetSection['data'] = [];
      let totalBudget = 0;
      let totalRealization = 0;

      // Process each subcategory
      subCategories.forEach((subItems, subCatCode) => {
        // Add subcategory header if it exists
        if (subItems[0].subCategory) {
          sectionData.push({
            kode: subItems[0].subCategory.code,
            uraian: subItems[0].subCategory.name,
            anggaran: '',
            realisasi: '',
            persen: ''
          });
        }

        // Add items under subcategory
        subItems
          .sort((a, b) => a.orderNumber - b.orderNumber)
          .forEach(item => {
            totalBudget += Number(item.budgetAmount);
            totalRealization += Number(item.realization);
            
            sectionData.push({
              kode: item.itemCode || '',
              uraian: `    ${item.description}`, // Added indentation for items
              anggaran: formatCurrency(Number(item.budgetAmount)),
              realisasi: formatCurrency(Number(item.realization)),
              persen: calculatePercentage(Number(item.realization), Number(item.budgetAmount))
            });
          });
      });

      sections.push({
        no: categoryCode,
        title: mainCategory.name,
        data: sectionData,
        total: {
          summary: `JUMLAH ${mainCategory.name}`,
          anggaran: formatCurrency(totalBudget),
          realisasi: formatCurrency(totalRealization),
          persen: calculatePercentage(totalRealization, totalBudget)
        }
      });
    });

    return sections.sort((a, b) => a.no.localeCompare(b.no));
  };


  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-black">Loading budget data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-red-600">Error: {error}</div>
      </div>
    );
  }

  if (!budgetData) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-black">No budget data found for the selected period</div>
      </div>
    );
  }

  const anggaranDesa = transformBudgetData(budgetData);

  return (
    <>
      {anggaranDesa.length > 0 ? (
        <table className="w-full text-white rounded-lg overflow-hidden border-collapse">
          <thead
            className={`${
              role === "auditor" ? "bg-[#0093DD]" : "bg-[#08B786]"
            }`}
          >
            <tr>
              <th className="border border-white py-1" rowSpan={2}>
                {village.villageName}
              </th>
              <th className="border border-white py-1" colSpan={5}>
                Anggaran & Realisasi {village.villageName}
              </th>
            </tr>
            <tr>
              <th className="border border-white py-1" colSpan={5}>
                {year}
              </th>
            </tr>
            <tr>
              <th className="border border-white py-1">Kode Rekening</th>
              <th className="border border-white pl-2 text-left py-1">
                Uraian
              </th>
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
                {section.data?.map((data, dataIndex) => (
                  <tr className="text-center" key={dataIndex}>
                    <td className="border border-white py-1">{data.kode}</td>
                    <td className="border border-white text-left pl-2 py-1">
                      {data.uraian}
                    </td>
                    <td className="border border-white py-1">
                      {data.anggaran}
                    </td>
                    <td className="border border-white py-1">
                      {data.realisasi}
                    </td>
                    <td className="border border-white py-1">{data.persen}</td>
                  </tr>
                ))}
                <tr className="text-center bg-gray-100">
                  <td className="border border-white py-1">
                    <b>{section.total?.summary}</b>
                  </td>
                  <td className="border border-white py-1"></td>
                  <td className="border border-white py-1">
                    <b>{section.total?.anggaran}</b>
                  </td>
                  <td className="border border-white py-1">
                    <b>{section.total?.realisasi}</b>
                  </td>
                  <td className="border border-white py-1">
                    <b>{section.total?.persen}</b>
                  </td>
                </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="text-black">No budget data available</div>
      )}
    </>
  );
}