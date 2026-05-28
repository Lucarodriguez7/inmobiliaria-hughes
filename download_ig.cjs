const fs = require('fs');

const ids = ['DYqIcStiR1w', 'DYSJjfNkWA1', 'DYDUHJICUGP', 'DXogiB0jbbR', 'DXfTQ_riTQQ'];

async function download() {
  for (const id of ids) {
    try {
      const res = await fetch(`https://www.instagram.com/p/${id}/media/?size=l`);
      if (res.ok) {
        const buffer = await res.arrayBuffer();
        fs.writeFileSync(`public/ig-${id}.jpg`, Buffer.from(buffer));
        console.log(`Downloaded ${id}`);
      } else {
        console.log(`Failed ${id} - ${res.status}`);
      }
    } catch (e) {
      console.log(`Error ${id} - ${e.message}`);
    }
  }
}

download();
