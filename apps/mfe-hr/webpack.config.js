const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
    entry: './src/index.js',

    mode: 'development',

    output: {
        publicPath: 'auto'
    },

    optimization: {
        runtimeChunk: false
    },

    devServer: {
        port: 3001,
        open: true,

        headers: {
            "Access-Control-Allow-Origin": "*"
        }
    },

    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: [
                            '@babel/preset-env',
                            '@babel/preset-react'
                        ]
                    }
                }
            }
        ]
    },

    resolve: {
        extensions: ['.js', '.jsx']
    },

    plugins: [
        new ModuleFederationPlugin({
            name: 'mfe_hr',

            filename: 'remoteEntry.js',

            exposes: {
                './HRApp': './src/App'
            },

            shared: {
                react: {
                    singleton: true,
                    eager: true,
                    requiredVersion: false
                },
                'react-dom': {
                    singleton: true,
                    eager: true,
                    requiredVersion: false
                }
            }
        }),

        new HtmlWebpackPlugin({
            template: './public/index.html'
        })
    ]
};