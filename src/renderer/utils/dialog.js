'use strict';

// @electron/remote is CommonJS with only named exports and __esModule=true;
// a default import resolves to undefined under webpack 4's interop helper.
const remote = require('@electron/remote')

export default {
    showOpenFile(callback) {
        remote.dialog.showOpenDialog({
            title: '请选择要打开的文件',
            filters: [
                { name: 'TXT', extensions: ['txt'] },
                { name: 'All Files', extensions: ['*'] }
            ],
            properties: ['openFile', 'showHiddenFiles']
          }).then(result => {
            callback(result.filePaths)
          }).catch(err => {
            console.log(err)
          })
    },
    showOpenVideoFile(callback) {
        remote.dialog.showOpenDialog({
            title: '请选择要打开的文件',
            filters: [
                { name: 'MP4', extensions: ['mp4'] },
                { name: 'All Files', extensions: ['*'] }
            ],
            properties: ['openFile', 'showHiddenFiles']
          }).then(result => {
            callback(result.filePaths)
          }).catch(err => {
            console.log(err)
          })
    },
      showOpenPdfFile(callback) {
        remote.dialog.showOpenDialog({
            title: '请选择要打开的文件',
            filters: [
                { name: 'PDF', extensions: ['pdf'] },
                { name: 'All Files', extensions: ['*'] }
            ],
            properties: ['openFile', 'showHiddenFiles']
          }).then(result => {
            callback(result.filePaths)
          }).catch(err => {
            console.log(err)
          })
    }
};