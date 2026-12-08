# ScientificData

[中文](#中文) · [English](#english) · [GitHub Releases](https://github.com/leiurayer/ScientificData-Releases/releases/latest)

## 中文

ScientificData 是一款适用于 Windows、macOS 和 Linux 的科学数据浏览与可视化工具。你可以打开 HDF5、NetCDF、NumPy 文件或 Zarr 目录，在数据树中找到变量，检查数组的形状、数据类型和属性。它也支持 CSV、Excel、Parquet 表格和 TIFF 图像。

- **查看多维切片。** 例如，查看随时间变化的温度场时，可以把纬度和经度设为行轴和列轴，再沿时间轴逐层查看同一区域。
- **从数值切换到图形。** 在表格中核对原始数值，用热图定位峰值，选取一行查看剖面，或用三维曲面和等高线观察整个矩阵。
- **保存结果。** 将当前图表保存为 PNG，或将选中的切片导出为 CSV、TSV、NPY 或 HDF5。

初次使用时，可以跟随使用说明打开示例矩阵 `peaks.npy`，查看热图并绘制中心行的剖面。

[项目主页](https://leiurayer.github.io/ScientificData-Releases/index.html?lang=zh-CN) · [下载最新版](https://leiurayer.github.io/ScientificData-Releases/download.html?lang=zh-CN) · [使用说明与示例](https://leiurayer.github.io/ScientificData-Releases/guide.html?lang=zh-CN) · [问题反馈](https://github.com/leiurayer/ScientificData-Releases/issues)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/app-zh-dark.webp">
  <img src="docs/assets/app-zh-light.webp" alt="ScientificData 打开 peaks.npy 后的工作台，左侧是数据树与数组属性，右侧是热图。">
</picture>

## English

ScientificData is a desktop application for exploring and visualizing scientific data on Windows, macOS and Linux. Open an HDF5, NetCDF or NumPy file, or a Zarr directory, and use the data tree to inspect a variable’s shape, data type and attributes. You can also open CSV, Excel and Parquet tables, as well as TIFF images.

- **Explore multidimensional slices.** For a temperature field that varies over time, assign latitude to rows and longitude to columns, then step through time to inspect the same region.
- **Compare values and plots.** Inspect individual values in a table, locate peaks on a heatmap, plot a profile across one row, or view the matrix as a 3D surface or contour plot.
- **Save the result.** Save the current plot as a PNG or export the selected slice as CSV, TSV, NPY or HDF5.

To try it out, follow the user guide to open the sample matrix `peaks.npy`, view its heatmap and plot a profile through its center row.

[Project website](https://leiurayer.github.io/ScientificData-Releases/index.en.html) · [Download the latest release](https://leiurayer.github.io/ScientificData-Releases/download.en.html) · [User guide and sample data](https://leiurayer.github.io/ScientificData-Releases/guide.en.html) · [Report an issue](https://github.com/leiurayer/ScientificData-Releases/issues)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/app-en-dark.webp">
  <img src="docs/assets/app-en-light.webp" alt="ScientificData displaying peaks.npy, with the data tree and array properties on the left and a heatmap on the right.">
</picture>

## 赞助

如果这个项目对您有很大帮助，并且您希望支持该项目的开发和维护，请随时扫描一下二维码进行捐赠。非常感谢您的捐款，谢谢！

If this project has been a great help to you and you would like to support its development and maintenance, please feel free to scan either QR code below to make a donation. Thank you very much for your donation!

![Alipay.png](https://s2.loli.net/2022/06/04/6LpfinSa5FoZmNB.png)![WeChat.png](https://s2.loli.net/2022/06/04/2yotOSvwmahPdXU.png)
