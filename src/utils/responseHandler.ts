async function responseHandler<T>(url: string, options: RequestInit, message: string): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export default responseHandler;
