export async function requestJSON(url: string, method: string, body?: unknown) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
      cache: 'no-store',
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.error || 'Não foi possível salvar. Tente novamente.');
    if (!data) throw new Error('O servidor não respondeu como esperado. Tente novamente.');
    return data;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('A conexão demorou mais que o esperado. Suas respostas foram mantidas nesta tela. Tente novamente.');
    }
    if (error instanceof TypeError) throw new Error('Sem conexão com o servidor. Suas respostas continuam nesta tela. Verifique a internet e tente novamente.');
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
