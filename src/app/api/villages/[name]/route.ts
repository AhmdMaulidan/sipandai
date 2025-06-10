import { prisma } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';


export async function GET(
  request: NextRequest,
  { params }: { params: { name: string } }
) {
  const { name } = params;
  const { searchParams } = new URL(request.url);
  
  const month = parseInt(searchParams.get('month') ?? '0');
  const year = parseInt(searchParams.get('year') ?? '0');
  const data = prisma.village.findFirst({
    where:{
        slug: name
    },
    include:{
        budgetPeriods:{
            where: {
                month: month,
                year: year
            },
            include:{
                budgetItems : true
            }
        }
    }
  })

//   const category = prisma.budgetCategory.findMany({
//       where:{

//       }
//   })
  
  return NextResponse.json({ 
    data
  });
}