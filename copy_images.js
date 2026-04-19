const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('unzipped').sort();
for(let i=0; i<120; i++) {
  if(files[i]) {
    fs.copyFileSync(
      path.join('unzipped', files[i]),
      path.join('public', 'sequence', `frame_${i}.jpg`)
    );
  }
}
console.log('Done copying 120 frames.');
