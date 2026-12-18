const CopyWebpackPlugin = require('copy-webpack-plugin');
const path = require('path');

module.exports = {
    mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',
    devServer: {
        contentBase: false,
        host: '0.0.0.0',
        port: process.env.PORT || 8576
    },
    devtool: 'cheap-module-source-map',
    target: 'web',
    entry: {
        'scratch-svg-renderer': './src/playground/index.js'
    },
    output: {
        library: 'ScratchSVGRenderer',
        libraryTarget: 'umd',
        path: path.resolve('playground'),
        publicPath: '/',
        filename: '[name].js'
    },
    module: {
        rules: [{
            include: [
                path.resolve('src'),
                path.resolve('node_modules', '@turbowarp', 'scratch-render-fonts')
            ],
            test: /\.js$/,
            loader: 'babel-loader',
            options: {
                presets: [['env', {targets: {}}]]
            }
        }, {
            test: /\.woff2$/,
            loader: 'url-loader',
            options: {
                esModule: false
            }
        }]
    },
    plugins: [
        new CopyWebpackPlugin([
            {
                from: 'src/playground/index.html'
            }
        ])
    ]
};
