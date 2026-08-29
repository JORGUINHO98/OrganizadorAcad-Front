import { StyleSheet } from "react-native";

const rolStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F7FA",
        padding: 20,
    },
    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#1F2937",
        marginBottom: 25,
        textAlign: "center",
    },
    input: {
        height: 50,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 10,
        paddingHorizontal: 15,
        fontSize: 16,
        color: "#1F2937",
        marginBottom: 15,
    },
    boton: {
        backgroundColor: "#2563EB",
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 25,
    },
    botonTexto: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    lista: {
        marginTop: 5,
    },
    columna: {
        backgroundColor: "#FFFFFF",
        padding: 18,
        marginBottom: 12,
        borderRadius: 10,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    rolTexto: {
        fontSize: 17,
        fontWeight: "500",
        color: "#374151",
    },
});

export default rolStyles;