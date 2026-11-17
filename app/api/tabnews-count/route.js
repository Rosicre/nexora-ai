export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1",
      { cache: "no-store" },
    );

    if (!response.ok) {
      return Response.json(
        { error: "Não foi possível consultar a API do TabNews." },
        { status: 502 },
      );
    }

    const rawTotal = response.headers.get("x-pagination-total-rows");
    const total = Number(rawTotal);
    if (rawTotal === null || !Number.isFinite(total) || total < 0) {
      return Response.json(
        { error: "A API do TabNews não retornou o total de conteúdos." },
        { status: 502 },
      );
    }

    return Response.json({ total }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json(
      { error: "Não foi possível consultar a API do TabNews." },
      { status: 502 },
    );
  }
}
