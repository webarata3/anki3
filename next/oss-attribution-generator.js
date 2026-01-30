import fs from 'fs';
import checker from 'license-checker';

checker.init(
  { production: true },
  (err, packages) => {
    if (err) throw err;

    for (const pkg of Object.values(packages)) {
      if (pkg.licenseFile && fs.existsSync(pkg.licenseFile)) {
        pkg.licenseText = fs.readFileSync(pkg.licenseFile, 'utf-8');
      }
    }

    fs.writeFileSync(
      'public/licenses.json',
      JSON.stringify(packages, null, 2)
    );
  }
);
