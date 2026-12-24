import http from './http';

// Recorre todas las páginas de un listado, para usarlo completo en un selector
export default async function fetchAll(url, params = {}) {
  const items = [];
  let page = 1;
  let lastPage = 1;

  do {
    const { data } = await http.get(url, { params: { ...params, page, per_page: 60 } });
    items.push(...data.data);
    lastPage = data.meta.last_page;
    page += 1;
  } while (page <= lastPage);

  return items;
}
