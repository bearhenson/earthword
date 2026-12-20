"""Check the preview's public-file boundary without needing a trusted certificate."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from serve import preview_directory


class PreviewTest(unittest.TestCase):
    def test_serves_live_assets_and_public_certificate_only(self):
        with TemporaryDirectory() as temporary:
            root = Path(temporary) / 'project'
            root.mkdir()
            (root / 'brand').mkdir()
            for name in ['index.html', 'words.js', '.env', 'server-key.pem', 'README.md',
                         'brand/logo.png', 'brand/build.py']:
                (root / name).write_text('fixture')
            (root / '.git').mkdir()
            (root / '.git/HEAD').write_text('private metadata')
            public = Path(temporary) / 'public.cer'
            public.write_text('public certificate')
            with preview_directory(root, public) as directory:
                files = {str(p.relative_to(directory)) for p in directory.rglob('*') if p.is_file()}
                self.assertEqual(files, {'index.html', 'words.js', 'brand/logo.png', 'earthword-local-ca.cer'})
                (root / 'index.html').write_text('updated game')
                self.assertEqual((directory / 'index.html').read_text(), 'updated game')
                self.assertEqual((directory / 'earthword-local-ca.cer').read_text(), 'public certificate')
            self.assertFalse(directory.exists())


if __name__ == '__main__':
    unittest.main()
