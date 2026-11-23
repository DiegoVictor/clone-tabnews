export async function GET() {
  try {
    const response = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new',
      { next: { revalidate: 3600 } },
    )

    if (!response.ok) {
      return Response.json(
        { error: 'TabNews API request failed' },
        { status: 502 },
      )
    }

    const totalRows = response.headers.get('x-pagination-total-rows')
    const total = Number(totalRows)
    if (!totalRows || !Number.isSafeInteger(total)) {
      return Response.json(
        { error: 'TabNews total count header is missing or invalid' },
        { status: 502 },
      )
    }

    return Response.json({ total })
  } catch (error) {
    console.error('Failed to fetch TabNews publication count:', error)
    return Response.json(
      { error: 'TabNews API request failed' },
      { status: 502 },
    )
  }
}
