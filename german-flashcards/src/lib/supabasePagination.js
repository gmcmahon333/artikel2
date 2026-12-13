const PAGE_SIZE = 500;

// Each synced table has an id unique within a user. Use that stable order to
// avoid shifting earlier rows if a device adds or removes a card between reads.
// An empty page, not a short page, is the end: the API may cap rows below PAGE_SIZE.
export async function readAllUserRows(client, table, userId) {
  const rows = [];
  let after;
  while (true) {
    let query = client.from(table).select("*").eq("user_id", userId)
      .order("id", { ascending: true });
    if (after !== undefined) query = query.gt("id", after);
    const { data, error } = await query.limit(PAGE_SIZE);
    if (error) return { data: null, error };
    if (!data?.length) return { data: rows, error: null };
    const next = data.at(-1).id;
    if (next == null || next === after) {
      throw new Error("Could not advance the deck sync cursor.");
    }
    rows.push(...data);
    after = next;
  }
}
