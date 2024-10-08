export function runMemoryMeasurements(obj: any) {
  const interval = 5000;
  if(!crossOriginIsolated) {
    console.log("不支持！", crossOriginIsolated);
    return
  }
  console.log(`下一次测量5 秒.`);
  setTimeout(() => measureMemory(obj), interval);
}

async function measureMemory(obj: any) {
  // 测量对象的内存消耗
  const { bytes } = await performance.measureUserAgentSpecificMemory(obj)
  console.log('bytes: ', bytes)
  console.log("内存占用：", getFileSize(bytes))
}

function getFileSize(size: number) {
 //把字节转换成正常文件大小
 if (!size) return '';
 const unit = 1024.0; //byte
 if (size < unit) return size + 'B';
 if (size < Math.pow(unit, 2)) return (size / unit).toFixed(2) + 'KB'; //kb
 if (size < Math.pow(unit, 3))
   return (size / Math.pow(unit, 2)).toFixed(2) + 'MB'; //M
 if (size < Math.pow(unit, 4))
   return (size / Math.pow(unit, 3)).toFixed(2) + 'G'; //G
 return (size / Math.pow(unit, 4)).toFixed(2) + 'T'; //T
}