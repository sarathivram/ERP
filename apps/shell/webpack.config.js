const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
    entry: './src/index.js',

    mode: 'development',

    devServer: {
        port: 3000,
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

    output: {
        publicPath: 'auto'
    },

    optimization: {
        runtimeChunk: false
    },

    resolve: {
        extensions: ['.js', '.jsx']
    },

    plugins: [
        new ModuleFederationPlugin({
            name: 'shell',

            remotes: {
                mfe_hr: 'mfe_hr@http://localhost:3001/remoteEntry.js'
            },

            shared: {
                react: {
                    singleton: true,
                    requiredVersion: false,
                    eager: true
                },
                "react-dom": {
                    singleton: true,
                    requiredVersion: false,
                    eager: true
                },
                "@erp/ui": {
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